
  
    // Initialize variables
    let scene, camera, renderer, controls, airpodsModel
    let isModelLoaded = false
    const loader = document.querySelector(".loader")
    const canvasContainer = document.getElementById("canvas-container")
    const exploreButton = document.querySelector(".explore-button")
  
    // Initialize Three.js scene
    function initScene() {
      // Create scene
      scene = new THREE.Scene()
      scene.background = new THREE.Color(0xffffff)
  
      // Create camera
      camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
      camera.position.z = 5
  
      // Create renderer
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(window.devicePixelRatio)
      renderer.outputEncoding = THREE.sRGBEncoding
      canvasContainer.appendChild(renderer.domElement)
  
      // Add ambient light
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
      scene.add(ambientLight)
  
      // Add directional light
      const directionalLight = new THREE.DirectionalLight(0xffffff, 1)
      directionalLight.position.set(5, 5, 5)
      scene.add(directionalLight)
  
      // Add point lights for highlights
      const pointLight1 = new THREE.PointLight(0xffffff, 1)
      pointLight1.position.set(10, 10, 10)
      scene.add(pointLight1)
  
      const pointLight2 = new THREE.PointLight(0xffffff, 0.8)
      pointLight2.position.set(-10, -10, -10)
      scene.add(pointLight2)
  
      // Add orbit controls
      controls = new THREE.OrbitControls(camera, renderer.domElement)
      controls.enableDamping = true
      controls.dampingFactor = 0.05
      controls.rotateSpeed = 0.7
      controls.minDistance = 3
      controls.maxDistance = 10
      controls.enablePan = false
  
      // Create a temporary placeholder for the AirPods model
      createPlaceholderModel()
  
      // Load the actual AirPods model
      loadAirPodsModel()
  
      // Handle window resize
      window.addEventListener("resize", onWindowResize)
  
      // Start animation loop
      animate()
    }
  
    // Create a placeholder model while the actual model loads
    function createPlaceholderModel() {
      const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16)
      const material = new THREE.MeshPhongMaterial({
        color: 0x0071e3,
        shininess: 100,
        transparent: true,
        opacity: 0.7,
      })
      const placeholderModel = new THREE.Mesh(geometry, material)
      placeholderModel.scale.set(0.5, 0.5, 0.5)
      placeholderModel.name = "placeholder"
      scene.add(placeholderModel)
  
      // Add animation to the placeholder
      function animatePlaceholder() {
        if (scene.getObjectByName("placeholder")) {
          placeholderModel.rotation.x += 0.01
          placeholderModel.rotation.y += 0.01
          requestAnimationFrame(animatePlaceholder)
        }
      }
      animatePlaceholder()
    }
  
    // Load the AirPods 3D model
    function loadAirPodsModel() {
      // For this example, we'll create a custom AirPods-like model
      // In a real implementation, you would use GLTFLoader to load a detailed model
  
      // Create a group to hold all parts of the AirPods
      airpodsModel = new THREE.Group()
  
      // Create the main body of one AirPod
      const podGeometry = new THREE.CapsuleGeometry(0.4, 1.2, 4, 8)
      const podMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.2,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
      })
  
      // Left AirPod
      const leftPod = new THREE.Mesh(podGeometry, podMaterial)
      leftPod.position.set(-1, 0, 0)
      leftPod.rotation.set(0, 0, -Math.PI / 12)
      airpodsModel.add(leftPod)
  
      // Right AirPod
      const rightPod = new THREE.Mesh(podGeometry, podMaterial)
      rightPod.position.set(1, 0, 0)
      rightPod.rotation.set(0, 0, Math.PI / 12)
      airpodsModel.add(rightPod)
  
      // Create the stems
      const stemGeometry = new THREE.CylinderGeometry(0.08, 0.08, 1.5, 8)
      const stemMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.2,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
      })
  
      // Left stem
      const leftStem = new THREE.Mesh(stemGeometry, stemMaterial)
      leftStem.position.set(-1, -1, 0)
      leftStem.rotation.set(Math.PI / 6, 0, -Math.PI / 12)
      airpodsModel.add(leftStem)
  
      // Right stem
      const rightStem = new THREE.Mesh(stemGeometry, stemMaterial)
      rightStem.position.set(1, -1, 0)
      rightStem.rotation.set(Math.PI / 6, 0, Math.PI / 12)
      airpodsModel.add(rightStem)
  
      // Add speaker mesh details
      const speakerGeometry = new THREE.CircleGeometry(0.2, 16)
      const speakerMaterial = new THREE.MeshBasicMaterial({ color: 0x333333 })
  
      // Left speaker
      const leftSpeaker = new THREE.Mesh(speakerGeometry, speakerMaterial)
      leftSpeaker.position.set(-1, 0, 0.4)
      leftSpeaker.rotation.set(0, 0, 0)
      airpodsModel.add(leftSpeaker)
  
      // Right speaker
      const rightSpeaker = new THREE.Mesh(speakerGeometry, speakerMaterial)
      rightSpeaker.position.set(1, 0, 0.4)
      rightSpeaker.rotation.set(0, 0, 0)
      airpodsModel.add(rightSpeaker)
  
      // Scale and position the model
      airpodsModel.scale.set(0.8, 0.8, 0.8)
      airpodsModel.position.set(0, 0, 0)
  
      // Remove placeholder and add the AirPods model
      setTimeout(() => {
        const placeholder = scene.getObjectByName("placeholder")
        if (placeholder) scene.remove(placeholder)
        scene.add(airpodsModel)
        isModelLoaded = true
  
        // Hide loader when model is ready
        loader.classList.add("hidden")
  
        // Add floating animation to the model
        animateModel()
      }, 2000) // Simulate loading time
    }
  
    // Animate the AirPods model
    function animateModel() {
      const initialY = airpodsModel.position.y
      let time = 0
  
      function floatAnimation() {
        time += 0.01
        airpodsModel.position.y = initialY + Math.sin(time) * 0.1
        requestAnimationFrame(floatAnimation)
      }
  
      floatAnimation()
    }
  
    // Handle window resize
    function onWindowResize() {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
  
    // Animation loop
    function animate() {
      requestAnimationFrame(animate)
  
      // Update controls
      controls.update()
  
      // Render scene
      renderer.render(scene, camera)
  
      // Rotate model slightly for showcase
      if (isModelLoaded && airpodsModel) {
        airpodsModel.rotation.y += 0.002
      }
    }
  
    // Initialize the scene
    initScene()
  
    // Add scroll animations
    function handleScroll() {
      const header = document.querySelector("header")
      const scrollPosition = window.scrollY
  
      // Add shadow to header on scroll
      if (scrollPosition > 50) {
        header.classList.add("scrolled")
      } else {
        header.classList.remove("scrolled")
      }
  
      // Animate elements when they come into view
      const animateElements = document.querySelectorAll(".feature-card, .exp-feature, .spec-group")
  
      animateElements.forEach((element) => {
        const elementPosition = element.getBoundingClientRect().top
        const windowHeight = window.innerHeight
  
        if (elementPosition < windowHeight * 0.85) {
          element.style.opacity = "1"
          element.style.transform = "translateY(0)"
        }
      })
    }
  
    // Initialize element animations
    function initAnimations() {
      const animateElements = document.querySelectorAll(".feature-card, .exp-feature, .spec-group")
  
      animateElements.forEach((element) => {
        element.style.opacity = "0"
        element.style.transform = "translateY(30px)"
        element.style.transition = "opacity 0.6s ease, transform 0.6s ease"
      })
  
      // Initial check for elements in view
      handleScroll()
    }
  
    // Add event listeners
    window.addEventListener("scroll", handleScroll)
  
    // Initialize animations
    initAnimations()
  
    // Handle explore button click
    exploreButton.addEventListener("click", () => {
      // Reset camera position for a better view
      camera.position.set(0, 0, 5)
      controls.reset()
  
      // Add a smooth animation to focus on the model
      const timeline = { zoom: 5 }
      const targetZoom = 3.5
  
      const zoomAnimation = {
        zoom: targetZoom,
      }
  
      const duration = 1000
      const startTime = Date.now()
  
      function animateCamera() {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
  
        // Ease function
        const easeOutCubic = (progress) => 1 - Math.pow(1 - progress, 3)
        const easedProgress = easeOutCubic(progress)
  
        // Update camera position
        const currentZoom = 5 - (5 - targetZoom) * easedProgress
        camera.position.z = currentZoom
  
        if (progress < 1) {
          requestAnimationFrame(animateCamera)
        }
      }
  
      animateCamera()
    })
  
    // Add smooth scrolling for navigation links
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault()
        const targetId = link.getAttribute("href")
        const targetElement = document.querySelector(targetId)
  
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 100,
            behavior: "smooth",
          })
        }
      })
    })
  
  
  