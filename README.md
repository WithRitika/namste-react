# Learn React

# parcel
 - Dev build
 - Local server
 - HMR = Hot Module Replacement
 - File watching algorithms - written in c++
 - Cashing - faster builds
 - Image Optimization
 - Minification
 - Bundling
 - Compress
 - Differential bundling
 - Code splitting
 - Consistent hasing
 - Diagnostic
 - Error Handling
 - HTTPs
 - Tree shaking - remove unused code
 - Different dev and prod build


 # Redux Toolkit
  - Install @reduxjs/toolkit and react-redux
     -  npm install @reduxjs/toolkit
     -  npm i react-redux
  - Build our redux store
     - Build our own store inside our utils folder : appStore.js
        - Using here configureStore() function to create a store.
  - Connect our store to our app
   - To provide the store to our applicatrion go to App.js
  - Create a slice(cart slice)
  - Dispatch an action
  - Selector

  # Testing in Reactjs (developer)
   - Type of testing
    - Unit testing
    - Integration testing (Multiple components are involved and talk to each other)
    - End to end testing (Testing an application as soon as user lands on the website to the user leaves the website and we will test all the flows, it statrts by user landing on the website and ends on user leaving the website)
      - It requires different types of tools
  - As a developer we are majorely concerned about the first two types of testing


  - Libraries to install to write testing
     - React testing library
       - 