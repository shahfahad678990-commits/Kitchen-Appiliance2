  AOS.init({
    once: true,          // animation runs only once
    duration: 1000,
    easing: 'ease-in-out',
    // startEvent: 'load',  // trigger on page load
  });

   
  // AI Chatbot Logic - Smart responses for kitchen categories
  const chatToggle = document.getElementById('chatToggleBtn');
  const chatWindow = document.getElementById('chatWindow');
  const closeChat = document.getElementById('closeChatBtn');
  const chatMessages = document.getElementById('chatMessages');
  const chatInput = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendChatBtn');
  
  function toggleChat() {
    chatWindow.classList.toggle('hidden');
  }
  
  chatToggle.addEventListener('click', toggleChat);
  closeChat.addEventListener('click', toggleChat);
  
  function addMessage(text, isUser) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    msgDiv.textContent = text;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  
  function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = '<span></span><span></span><span></span>';
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  
  function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) indicator.remove();
  }
  
  // AI Response Generator based on keywords (Cookware, Refrigeration, Appliances, Food Storage, Knives, Laundry, Accessories)
  function getBotResponse(userMsg) {
    const msg = userMsg.toLowerCase();
    if (msg.includes('cookware') || msg.includes('pan') || msg.includes('pot')) {
      return "🍳 Our Cookware collection includes premium stainless steel sets, non-stick fry pans, cast iron skillets, and Dutch ovens. All are durable and heat-efficient! Would you like specific recommendations?";
    }
    if (msg.includes('refrigeration') || msg.includes('fridge') || msg.includes('refrigerator') || msg.includes('cooler')) {
      return "❄️ Explore our Refrigeration range: French door refrigerators, side-by-side, mini fridges, and wine coolers. Energy-efficient and stylish. Need help choosing the right size?";
    }
    if (msg.includes('appliance') || msg.includes('air fryer') || msg.includes('mixer') || msg.includes('blender') || msg.includes('microwave')) {
      return "⚡ Our Appliances category features air fryers, stand mixers, blenders, coffee makers, and more. Top brands with warranty. Which appliance are you looking for?";
    }
    if (msg.includes('storage') || msg.includes('container') || msg.includes('food storage') || msg.includes('airtight')) {
      return "🥡 Keep your kitchen organized with our Food Storage solutions: glass containers, vacuum sealers, BPA-free lids, and pantry jars. Freshness guaranteed!";
    }
    if (msg.includes('knife') || msg.includes('knives') || msg.includes('tool') || msg.includes('utensil') || msg.includes('cutting')) {
      return "🔪 Our Knives & Tools section includes professional chef knives, knife blocks, silicone utensils, peelers, and graters. High-carbon German steel for precision.";
    }
    if (msg.includes('laundry') || msg.includes('washer') || msg.includes('dryer') || msg.includes('washing')) {
      return "🧺 Upgrade your laundry routine with our washers, dryers, steamers, and ironing boards. Energy-efficient and smart features available!";
    }
    if (msg.includes('accessories') || msg.includes('apron') || msg.includes('cutting board') || msg.includes('mitt') || msg.includes('towel')) {
      return "✨ Discover beautiful kitchen accessories: bamboo cutting boards, chef aprons, oven mitts, kitchen towels, and spice racks. Style meets functionality!";
    }
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
      return "Hello! Welcome to Homixa. I can help you find the best Cookware, Refrigeration, Appliances, Food Storage, Knives, Laundry, and Accessories. What can I assist you with today?";
    }
    if (msg.includes('price') || msg.includes('cost') || msg.includes('cheap') || msg.includes('expensive')) {
      return "💰 We offer products for every budget! From affordable essentials to premium collections. Which category interests you? (Cookware, Refrigeration, Appliances, etc.)";
    }
    if (msg.includes('delivery') || msg.includes('shipping') || msg.includes('return')) {
      return "🚚 We provide free shipping on orders over $50, easy returns within 30 days, and fast delivery across all categories. Need specific details?";
    }
    return "Thank you for reaching out! I'm your Homixa assistant. Please ask about our categories: 🍳 Cookware, ❄️ Refrigeration, ⚡ Appliances, 🥡 Food Storage, 🔪 Knives & Tools, 🧺 Laundry, or ✨ Accessories. How can I help?";
  }
  
  async function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;
    addMessage(message, true);
    chatInput.value = '';
    showTypingIndicator();
    setTimeout(() => {
      removeTypingIndicator();
      const reply = getBotResponse(message);
      addMessage(reply, false);
    }, 600);
  }
  
  sendBtn.addEventListener('click', sendMessage);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });
  
  // Search bar alert
  const searchInputs = document.querySelectorAll('#input-group-1, #input-group-1-mobile');
  searchInputs.forEach(input => {
    input.addEventListener('keypress', function(e) {
      if(e.key === 'Enter') {
        let query = this.value.trim();
        if(query) Swal.fire({ title: 'Search Homixa', text: `Searching for "${query}" across all categories.`, icon: 'info', background: '#1f2937', color: '#fff' });
        else Swal.fire({ text: 'Enter a product or category', icon: 'warning', background: '#1f2937' });
      }
    });
  });
  
  // Add to cart alerts
  document.querySelectorAll('.text-green-800').forEach(btn => {
    btn.addEventListener('click', () => {
      Swal.fire({ title: 'Added to Cart!', text: 'Item added successfully. Continue shopping!', icon: 'success', background: '#1f2937', color: '#fff', timer: 1500, showConfirmButton: false });
    });
  });