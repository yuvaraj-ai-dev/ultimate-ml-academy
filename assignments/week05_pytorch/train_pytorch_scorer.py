import pandas as pd
import numpy as np
import os

# We import PyTorch dynamically to prevent failures if torch is not installed yet
try:
    import torch
    import torch.nn as nn
    import torch.optim as optim
    from torch.utils.data import Dataset, DataLoader
    from sklearn.model_selection import train_test_split
    from sklearn.preprocessing import StandardScaler
except ImportError:
    print("WARNING: PyTorch or Scikit-Learn is not installed. Please install them using:")
    print("pip install torch scikit-learn")

# 1. Custom PyTorch Dataset
class CreditDataset(Dataset):
    def __init__(self, X_data, y_data):
        self.X = torch.tensor(X_data, dtype=torch.float32)
        self.y = torch.tensor(y_data.values, dtype=torch.float32).unsqueeze(1) # shape [N, 1]
        
    def __len__(self):
        return len(self.y)
        
    def __getitem__(self, idx):
        return self.X[idx], self.y[idx]

# 2. Multi-Layer Perceptron Model definition
class CreditScorerNet(nn.Module):
    def __init__(self, input_dim):
        super(CreditScorerNet, self).__init__()
        # Define layers
        self.network = nn.Sequential(
            nn.Linear(input_dim, 16),
            nn.ReLU(),
            nn.Dropout(p=0.2), # Dropout to prevent overfitting
            
            nn.Linear(16, 8),
            nn.ReLU(),
            nn.Dropout(p=0.1),
            
            nn.Linear(8, 1),
            nn.Sigmoid() # Output a probability between 0 and 1
        )
        
    def forward(self, x):
        return self.network(x)

def run_pytorch_training():
    data_file = "credit_score_data.csv"
    if not os.path.exists(data_file):
        print(f"Error: {data_file} not found. Run generate_data.py first.")
        return

    # Load and preprocess
    df = pd.read_csv(data_file)
    features = ['age', 'annual_income', 'debt_to_income_ratio', 'savings_balance', 'payment_history_score']
    X = df[features]
    y = df['approved']
    
    # Train-test split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    # Scale features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Instantiate PyTorch Datasets & DataLoaders
    train_dataset = CreditDataset(X_train_scaled, y_train)
    test_dataset = CreditDataset(X_test_scaled, y_test)
    
    train_loader = DataLoader(train_dataset, batch_size=32, shuffle=True)
    test_loader = DataLoader(test_dataset, batch_size=32, shuffle=False)
    
    # Instantiate Model, Loss (BCELoss for binary classification), and Optimizer
    input_dim = len(features)
    model = CreditScorerNet(input_dim)
    criterion = nn.BCELoss() # Binary Cross Entropy Loss
    optimizer = optim.Adam(model.parameters(), lr=0.005)
    
    epochs = 15
    print("=" * 60)
    print("STARTING PYTORCH CREDIT SCORER TRAINING")
    print("=" * 60)
    
    # Training Loop
    for epoch in range(epochs):
        model.train() # Set model to training mode
        epoch_loss = 0.0
        
        for batch_X, batch_y in train_loader:
            # --- Z-F-L-B-S TRAINING FLOW ---
            
            # Z: Zero gradients
            optimizer.zero_grad()
            
            # F: Forward pass
            predictions = model(batch_X)
            
            # L: Loss calculation
            loss = criterion(predictions, batch_y)
            
            # B: Backward pass
            loss.backward()
            
            # S: Step optimizer
            optimizer.step()
            
            epoch_loss += loss.item() * batch_X.size(0)
            
        epoch_loss /= len(train_loader.dataset)
        
        # Validation evaluation
        model.eval() # Set model to evaluation mode
        val_loss = 0.0
        correct = 0
        total = 0
        with torch.no_grad():
            for batch_X, batch_y in test_loader:
                preds = model(batch_X)
                loss = criterion(preds, batch_y)
                val_loss += loss.item() * batch_X.size(0)
                
                # Accuracy calculation
                predicted_classes = (preds >= 0.5).float()
                correct += (predicted_classes == batch_y).sum().item()
                total += batch_y.size(0)
                
        val_loss /= len(test_loader.dataset)
        val_acc = (correct / total) * 100
        
        print(f"Epoch {epoch+1:2d}/{epochs:2d} | Train Loss: {epoch_loss:.4f} | Val Loss: {val_loss:.4f} | Val Acc: {val_acc:.2f}%")
        
    print("-" * 60)
    # Save the model weights
    model_weights_path = "credit_scorer_weights.pth"
    torch.save(model.state_dict(), model_weights_path)
    print(f"Model weights saved to: {model_weights_path}")
    print("=" * 60)

if __name__ == "__main__":
    run_pytorch_training()
