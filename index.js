var initialPath = `M 10 100 Q 500 100 990 100`

var finalPath =`M 10 100 Q 500 100 990 100`

document.querySelector("#string")

string.addEventListener("mouseenter", function(dets){
     var newPath =`M 10 100 Q  ${dets.x} ${dets.y} 990 100`

    gsap.to("svg path",{
        attr:{
            d:newPath,
        },
        duration:0.5,
        ease:"power3.out"
    })
})

string.addEventListener("mouseleave", function(dets){
   gsap.to("svg path",{
     attr:{d:finalPath},
        duration:0.5,
        ease:"elastic.out(1,0.1)",

    })
})
