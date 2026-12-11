# Run into virtual machine Master only
# Initialize Kubernetes master
sudo kubeadm init --pod-network-cidr=10.244.0.0/16  # replace ip with your ip

# After successful initialization, configure kubectl:
mkdir -p $HOME/.kube

sudo cp -i /etc/kubernetes/admin.conf $HOME/.kube/config

sudo chown $(id -u):$(id -g) $HOME/.kube/config

# Install network plugin
kubectl apply -f https://github.com/flannel-io/flannel/releases/latest/download/kube-flannel.yml

# check
kubectl get pods -A

# Join worker nodes
kubeadm token create --print-join-command
	#Copy the actual generated command and execute it on both worker nodes
	
# Verify your Kubernetes cluster
kubectl get nodes -o wide

