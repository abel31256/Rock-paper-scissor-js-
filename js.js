  let score =  JSON.parse(localStorage.getItem('score')) || {
            win: 0,
            loose: 0,
            tie: 0
        };
       
        document.querySelector(".js-rock").addEventListener('click', ()=>{

            playGame("rock",);
        });
          document.querySelector(".js-paper").addEventListener('click', ()=>{
            playGame("paper");
        });
        document.querySelector(".js-scissor").addEventListener('click', ()=>{
            playGame("scissor");
        });
        document.querySelector(".js-reset").addEventListener('click', ()=>{
            resetFun();
        });
        document.querySelector(".js-autoplay").addEventListener('click', ()=>{
            autoPlay();
        });
        document.body.addEventListener('key', ()=>{
            if(Event === 'enter'){
                playGame("rock");
            }
        });
        function comMove(){
            let computerMove = Math.random();
            if(computerMove > 0 && computerMove <= 1/3){
                return "rock";
            }else if(computerMove > 1/3 && computerMove <= 2/3){
                
                return "paper";
            }else if(computerMove > 2/3 && computerMove <= 1){
                console.log(computerMove)
                return "scissor";
            }
           
        }
    
        function playGame(playerMove){
          let computerMove = comMove();
          let result = "";
            if(playerMove === "rock"){
                if(computerMove === "rock"){
                    result = 'tie'
                }else if(computerMove === "paper"){
                    result = 'you lose'
                }else if(computerMove === "scissor"){
                    result = 'you win'
                }
            }else if(playerMove === "paper"){
                if(computerMove === "rock"){
                    result = 'you win'
                }else if(computerMove === "paper"){
                    result = 'tie'
                }else if(computerMove === "scissor"){
                    result = 'you lose'
                }
            }else if(playerMove === "scissor"){
                if(computerMove === "rock"){
                   result = 'you lose'
                }else if(computerMove === "paper"){
                    result = 'you win'
                }else if(computerMove === "scissor"){
                    result = 'tie'
                }
            }
            if(result === 'you win'){
                score.win++
            }else if(result === 'you lose'){
                score.loose++
            } else if(result === 'tie'){
                score.tie++
            } 
            localStorage.setItem('score', JSON.stringify(score));

            document.querySelector(".js-result").innerHTML = `${result}`;

            document.querySelector(".js-result-score").innerHTML = `win : ${score.win}, loose : ${score.loose}, tie : ${score.tie}`;
            
            document.querySelector(".js-show-move").innerHTML =` you : <img class="move-img" src="images/${playerMove}-emoji.png"> computer : <img class="move-img" src="images/${computerMove}-emoji.png">`;
        }

        let setId = 0 ;
        let isautoPlaying;

       function autoPlay(){
        
         if(!isautoPlaying){
                setId = setInterval(()=>{
                
                let computerMove = comMove();
                let playerMove = comMove();
                playGame(playerMove);
    
                  },1000);
           
                   document.querySelector(".js-autoplay").innerHTML = "Stop autoplay";
                 isautoPlaying = true;
           
         } else{
           
            clearInterval(setId);
             document.querySelector(".js-autoplay").innerHTML = "Autoplay";
            isautoPlaying = false;
           
         }
        
        
       }

      function resetFun(){
        score = localStorage.removeItem('score');
        score = {
            win: 0,
            loose: 0,
            tie: 0
        };
        if(isautoPlaying === true){
            autoPlay();
        }
        document.querySelector(".js-result-score").innerHTML = `win : ${score.win}, loose : ${score.loose}, tie : ${score.tie}`;
        document.querySelector(".js-result").innerHTML = ``;
      }
