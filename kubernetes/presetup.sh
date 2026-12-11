# Run into virtual machines
# Run on all three machines:
sudo swapoff -a

# Disable swap permanently
sudo sed -i '/ swap / s/^/#/' /etc/fstab

# Configure kernel modules
sudo tee /etc/modules-load.d/k8s.conf <<EOF
overlay
br_netfilter
EOF

# Load modules:
sudo modprobe overlay
sudo modprobe br_netfilter

# Configure networking
sudo tee /etc/sysctl.d/k8s.conf <<EOF
net.bridge.bridge-nf-call-iptables = 1
net.ipv4.ip_forward = 1
net.bridge.bridge-nf-call-ip6tables = 1
EOF

# Apply
sudo sysctl --system

# Install containerd
sudo apt update
sudo apt install -y containerd

# Generate containerd configuration
sudo mkdir -p /etc/containerd

containerd config default | sudo tee /etc/containerd/config.toml

# Enable systemd cgroups
sudo sed -i 's/SystemdCgroup = false/SystemdCgroup = true/' /etc/containerd/config.toml

# Restart containerd
sudo systemctl restart containerd
sudo systemctl enable containerd

# Check
sudo systemctl status containerd


