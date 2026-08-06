particlesJS("particles-js",

{
    particles:
    {

        number:
        {
            value: 150,
            density:
            {
                enable:true,
                value_area:900
            }
        },


        color:
        {
            value:[
                "#00ff88",
                "#8a2be2",
                "#00ffaa"
            ]
        },


        shape:
        {
            type:"circle"
        },


        opacity:
        {
            value:0.7,
            random:true
        },


        size:
        {
            value:3,
            random:true
        },


        line_linked:
        {
            enable:true,
            distance:150,
            color:"#00ff88",
            opacity:0.25,
            width:1
        },


        move:
        {
            enable:true,

            speed:2,

            direction:"none",

            random:false,

            straight:false,

            out_mode:"out",

            bounce:false
        }

    },


    interactivity:
    {

        detect_on:"canvas",


        events:
        {

            onhover:
            {
                enable:true,
                mode:"grab"
            },


            onclick:
            {
                enable:true,
                mode:"push"
            },


            resize:true
        },


        modes:
        {

            grab:
            {
                distance:180,

                line_linked:
                {
                    opacity:0.8
                }
            },


            push:
            {
                particles_nb:5
            }

        }

    },


    retina_detect:true

});