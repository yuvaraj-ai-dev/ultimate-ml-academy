# 🔥 Week 5 Assignment: Credit Scoring with PyTorch Deep Neural Networks

## 🎯 Objective
Your goal is to build, train, and evaluate a multi-layer feedforward neural network (MLP) in **PyTorch** to predict credit scores based on customer financials.

---

## 🧠 Mnemonic Mnemonic: PyTorch Training Loop Step
When coding a neural network training loop in PyTorch, memorize this action flow:
*   **Z**ero **F**orward **L**oss **B**ackward **S**tep
    *   **Z**ero: Reset gradients (`optimizer.zero_grad()`) - *Wipe the whiteboard clean.*
    *   **F**orward: Pass inputs through the model (`outputs = model(inputs)`) - *Make a guess.*
    *   **L**oss: Calculate how wrong you are (`loss = criterion(outputs, targets)`) - *Check the answer key.*
    *   **B**ackward: Backpropagate errors (`loss.backward()`) - *Calculate blame for each neuron.*
    *   **S**tep: Adjust weights (`optimizer.step()`) - *Move closer to the correct answer.*

**Trick to remember:** **Z**ebra **F**inds **L**ion **B**ehind **S**tone.

---

## 🛠️ Tasks
1.  Define a subclass of `torch.nn.Module` representing a Feedforward Network with:
    *   An input layer matching the customer financial features (e.g., age, income, debt ratio).
    *   Two hidden layers with ReLU activations and Dropout layers to prevent overfitting.
    *   An output layer with a Sigmoid (for binary approval) or Linear layer (for score regression).
2.  Write a custom PyTorch `Dataset` and wrapper `DataLoader` to handle batching and shuffling.
3.  Write the training loop using the **Z-F-L-B-S** method.
4.  Monitor train loss vs validation loss and plot curves.
5.  Save the model using `torch.save(model.state_dict(), 'credit_model.pth')`.
