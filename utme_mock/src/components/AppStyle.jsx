const AppStyle = (props) => {
    
    const non_color = `
        // .hide_print {
        //     display: block;    
        // }
        @media print {
            @page {
                margin: 0;
            }
            body {
                margin: 3.6cm
            }
            .hide_print {
                display: none;
            }
        }
        html {
            scroll-behavior: smooth;
            background: url(${props.api}assets/img/bg.jpg) no-repeat center center fixed; 
            background-size: cover;            
            -webkit-background-size: cover;
            -moz-background-size: cover;
            -o-background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
        }

        body {
            margin:0;
            font-size: 18px;
            background: inherit !important;
            font-family: "times new roman";
        }

        * {
            transition: width .3s;
            transition: height .3s;
            transition: background .3s;
            transition: color .3s;
        }

        .primary_text{
            font-family: inherit;
        }

        .btn_ {
            border-radius: 3px;
            padding: 5px 14px;
            font-size: inherit;
            font-family: inherit;
            border: none;
            cursor: pointer;
            transition: all .3s;
            outline: none;
            box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
        }
        .btn_:hover {
            opacity: .9;
        }
        .btn_:active {
            opacity: .6;
            border: none;
            outline: none;
        }
        .btn_:disabled {
            opacity: .8;
            cursor: not-allowed;
        }

        .container {
            box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;
        }
           
        ::-webkit-scrollbar {
            width: 10px;
            border-radius: 12px;
        }

        ::-webkit-scrollbar-thumb {
            border-radius: 12px;
        }

        .form-control {
            outline: none;
            border: 1px solid;
            box-shadow: none;
        }

        .form-control:focus {
            outline: none;
            box-shadow: none;
        }

        .form-group {
            position: relative;
        }

        .pswd {
            padding-right: 38px;
        }

        .form-group .toggle_btn {
            position: absolute;
            right: 7px;
            border: none;
            top: 30px;
        }

        .basic_container {
            margin: 20px auto;
            padding: 14px 18px;
            overflow-x: hidden;
        }

        .ele_grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            grid-gap: 10px;
            padding: 15px 0px;
        }
        
        .ele_grid>* {
            border: none;
            padding: 8px 1px;
        }

        .cbt_holder{
            display: flex;
            height: 88%;
            overflow-y: scroll;
            position: fixed;
            width: 100%;
            margin-top: 20px;
        }

        .cbt_holder >*{
            padding: 12px 12px;
        }

        .cbt_holder>.side {
            width: 28%;
            height: fit-content;
            margin: 0px auto;
        }

        .cbt_holder>.side .passport {
            width: 100%;
            max-height: 300px;
            border-radius: 5px;
            margin: auto;
        }

        .cbt_holder>.main {
            width: 68%;
            margin: 0px auto;
            height: 98% !important;
            overflow-y: scroll;
        }

        .total_quest {
            display: block;
            text-align: right;
            margin-top: 8px;
            padding: 0px 10px;
            padding-top: 7px;
            border-top-left-radius: 5px;
            border-top-right-radius: 5px;

        }
        .question_holder {
            position: relative;
        }

        .question_sec {
            padding: 7px 10px;
            padding-top: 1px;
            border-bottom-left-radius: 5px;
            border-bottom-right-radius: 5px;
        }

        .question_btngrp {
            display: block;
            width: 80%;
            margin: 8px auto;
        }

        .question_btngrp>button {
            border: none;
            border-radius: 15px;
            padding: 4px 16px;
        }

        .question_btngrp>button:first-child {
            
        }

        .question_btngrp>button:last-child {
            float: right;
        }        


        .subject_holder {
            display: flex;
            width: 100%;
            
        }
        .subject_holder button {
            border-radius: 4px;
            margin: auto;
            text-transform: uppercase !important;
        }

        .subject_holder {
            margin-top: 8px;
        }

        .sel_ans_option, .answerOptions {
            display: block;
            width: 100%;
            border-radius: 20px;
            position: relative;
            padding: 1px 15px;
            margin: 3px 0px;
        }

        .sel_ans_option>span, .answerOptions>span {
            display: block;
            width: 15px;
            height: 15px;
            display: block;
            border-radius: 20px;
            position: absolute;
            top: 25%;
            right: 15px;
        }



        .Total_number_question .total_numb_quest_holder {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(40px, 1fr));
            overflow: hidden;
            grid-gap: 5px;
            text-align: center;
            border: 1px solid #28a745;
            margin: auto;
            border-radius: 10px;
            padding: 3px;

        }

        .Total_number_question .total_numb_quest_holder b {
            display: block;
        }
        .Total_number_question .total_numb_quest_holder > div {
            border: 1px solid #28a745;
            margin: 1.5px; 
            border-radius: 5px;
            cursor: pointer;
        }

        .edit_question_question_panel >div {
            padding: 8px 14px;
            margin: 5px 1px;
        }

        .edit_question_selection_panel {
            padding: 8px 14px;
            margin: 5px 1px;
            display: flex;
        }

        .edit_question_selection_panel select {
            margin: auto;
        }

        .question_image {
            width: fit-content;
            height: 150px;
            text-align: center;
        }

        .question_image img {
            width: auto;
            height: 100%;
            margin: auto;
        }

        .msubmit {
            display: none;
        }

        @media only screen and (max-width: 600px) {
            .msubmit {
                display: block;
            }

            .cbt_holder{
                display: block; 
                font-size: 16px !important;               
            }

            .cbt_holder>.side {
                width: 98%;
                margin: 0px 1%; 
                display: flex;               
            }
            
            .cbt_holder>.side .passport {
                width: 40%;
                margin-right: 1%;
            }

            .cbt_holder>.side>.m_timer {
                width: 58%;
                margin-left: 1%;
            }

            
    
            .cbt_holder>.main {
                width: 98%;
                margin: 20px 1%;   

            }

        }

    `

    const modal = `
        .mymodal {
            position: fixed; 
            z-index: 1; 
            padding: 12px;
            padding-top: 20px; 
            left: 0;
            top: 44px;
            width: 100%; 
            height: 100%; 
            overflow: auto;

        }
        
        /* Modal Content */
        .mymodal .modal-content {
            position: relative;
            margin: auto;
            padding: 0;
            max-width: 600px;
            box-shadow: 0 4px 8px 0 rgba(0,0,0,0.2);
            -webkit-animation-name: animatetop;
            -webkit-animation-duration: 0.4s;
            animation-name: animatetop;
            animation-duration: 0.4s
            border-radius: 17px;
        }
        
        /* Add Animation */
        @-webkit-keyframes animatetop {
            from {top:-300px; opacity:0} 
            to {top:0; opacity:1}
        }
        
        @keyframes animatetop {
            from {top:-300px; opacity:0}
            to {top:0; opacity:1}
        }
        
        
        .mymodal .modal-header {
            padding: 5px 16px;
            font-weight: 600;
        }
        
        .mymodal .modal-body {
            padding: 2px 16px;
            overflow-y: scroll;
        }

        .fixed_height {
            height: 450px;
        }
        
        .mymodal .modal-footer {
            padding: 8px 16px;
        }
    `

    const serverLoading = `
        .loader {
            border: 7px solid #f3f3f3;
            border-top: 7px solid #28a745;
            border-bottom: 7px solid #28a745;
            border-radius: 50%;
            width: 45px;
            height: 45px;
            margin: 0 auto;
            margin-top: 10%;
            animation: spin .5s linear infinite;

        }

        .loader_holder {
        position: fixed;
        background-color: rgba(0,0,0,.4);
        z-index: 999999;
        top: 0px;
        left: 0px;
        width: 100%;
        height: 100%;
        }

        .loadingTextHolder {
            background: #fff;
            width: 320px;
            padding-left: 8px;
            padding-right: 8px;
            border-radius: 4px;
            height: 30px;
            color: #28a745;
            overflow: hidden;
            text-align: center;
            margin: 10px auto;
            position: relative;
        }

        .loadingTextHolder > div {
            position: absolute;
            top: 60px;
            text-align: center;
            width: 100%;

        }

        .loadingText {
            animation: goup 15.9s linear forwards;
        }        

        .loadingText2 {
            animation: goup2 20.9s linear 13s 1 normal forwards;
        }

        .loadingText3 {
            animation: goup3 40.9s linear 29s 1 normal forwards;
        }

        .loadingText4 {
            animation: goup4 55.9s linear 63s 1 normal forwards;
        }

        .loadingText5 {
            animation: goup5 12s linear 113s 1 normal forwards;
        }

        @keyframes goup {
            0% {
                top: 2px;
            }
            90% {
                top: 2px
            }
            100% {
                top: -100px;
            }
        }

        @keyframes goup2 {
            0% {
                top: 40px;
            }
            10% {
                top: 2px;
            }
            90% {
                top: 2px;
            }
            100% {
                top: -100px;
            }
        }

        @keyframes goup3 {
            0% {
                top: 40px;
            }
            10% {
                top: 2px;
            }
            90% {
                top: 2px;
            }
            100% {
                top: -100px;
            }
        }

        @keyframes goup4 {
            0% {
                top: 40px;
            }
            10% {
                top: 2px;
            }
            90% {
                top: 2px;
            }
            100% {
                top: -100px;
            }
        }

        @keyframes goup5 {
            0% {
                top: 40px;
            }
            10% {
                top: 2px;
            }
            90% {
                top: 2px;
            }
            100% {
                top: 2px;
            }
        }


        @keyframes spin {
            0% {
            transform: rotate(0deg);
            }
            

            100% {
            transform: rotate(360deg);
            }
        } 
    `

    const color = `
        .trns_primary_bg {
            background: rgba(40, 167, 69, .3)
        }
        .primary_bg {
            background: #28a745;
        }
        .text_color {
            color: #fff;
        }
        .primary_text {
            color: #28a745 !important;
        }
        .white_bg {
            background: #fff !important;
        }
        .bg_container {
            background: #f2f2f2;
        }

        .basic_container {
            background: #fff;
        }
        .basic_container>h2 {
            color: #28a745;
        }

        ::-webkit-scrollbar {
            background-color: rgba(40, 167, 69, .3);
        }

        ::-webkit-scrollbar-thumb {
            background-color: #28a745;
        }

        ::-webkit-scrollbar-thumb:hover {
            opacity: .3;
        }

        ::-webkit-scrollbar-button {
            background-color: #28a745;
            background-size: 10px 10px;
            background-repeat: no-repeat;
            background-position: center center;
            height: 18px;
            width: 1em;
            -webkit-box-shadow: inset 1px 1px 2px rgba(0,0,0,0.2);
        }

        ::-webkit-scrollbar-button:horizontal:increment {
            background-image: url(https://dl.dropboxusercontent.com/u/55165267/icon2.png);
        }

        ::-webkit-scrollbar-button:end:increment {
            background-image: url(data:image/svg+xml;utf8;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iaXNvLTg4NTktMSI/Pgo8IS0tIEdlbmVyYXRvcjogQWRvYmUgSWxsdXN0cmF0b3IgMTYuMC4wLCBTVkcgRXhwb3J0IFBsdWctSW4gLiBTVkcgVmVyc2lvbjogNi4wMCBCdWlsZCAwKSAgLS0+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIgImh0dHA6Ly93d3cudzMub3JnL0dyYXBoaWNzL1NWRy8xLjEvRFREL3N2ZzExLmR0ZCI+CjxzdmcgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgdmVyc2lvbj0iMS4xIiBpZD0iQ2FwYV8xIiB4PSIwcHgiIHk9IjBweCIgd2lkdGg9IjE2cHgiIGhlaWdodD0iMTZweCIgdmlld0JveD0iMCAwIDQwNC4zMDggNDA0LjMwOSIgc3R5bGU9ImVuYWJsZS1iYWNrZ3JvdW5kOm5ldyAwIDAgNDA0LjMwOCA0MDQuMzA5OyIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+CjxnPgoJPHBhdGggZD0iTTAsMTAxLjA4aDQwNC4zMDhMMjAyLjE1MSwzMDMuMjI5TDAsMTAxLjA4eiIgZmlsbD0iIzAwMDAwMCIvPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+CjxnPgo8L2c+Cjwvc3ZnPgo=);
        }
        

        ::-webkit-scrollbar-button:start:decrement {
            background-image: url(data:image/svg+xml;utf8;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iaXNvLTg4NTktMSI/Pgo8IS0tIEdlbmVyYXRvcjogQWRvYmUgSWxsdXN0cmF0b3IgMTYuMC4wLCBTVkcgRXhwb3J0IFBsdWctSW4gLiBTVkcgVmVyc2lvbjogNi4wMCBCdWlsZCAwKSAgLS0+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIgImh0dHA6Ly93d3cudzMub3JnL0dyYXBoaWNzL1NWRy8xLjEvRFREL3N2ZzExLmR0ZCI+CjxzdmcgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgdmVyc2lvbj0iMS4xIiBpZD0iQ2FwYV8xIiB4PSIwcHgiIHk9IjBweCIgd2lkdGg9IjE2cHgiIGhlaWdodD0iMTZweCIgdmlld0JveD0iMCAwIDI1NSAyNTUiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDI1NSAyNTU7IiB4bWw6c3BhY2U9InByZXNlcnZlIj4KPGc+Cgk8ZyBpZD0iYXJyb3ctZHJvcC11cCI+CgkJPHBvbHlnb24gcG9pbnRzPSIwLDE5MS4yNSAxMjcuNSw2My43NSAyNTUsMTkxLjI1ICAgIiBmaWxsPSIjMDAwMDAwIi8+Cgk8L2c+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPGc+CjwvZz4KPC9zdmc+Cg==)
        }

        .form-control {
            border-color: #28a745 !important;
        }
        .form-control:focus {
            border-color: #28a745 !important;
        }

        .form-group .toggle_btn {
            background: transparent;
        }

        

        .total_quest {
            color: #28a745;
            background-color: #fff;
            border-top: 2px solid #28a745;
            border-left: 2px solid #28a745;
            border-right: 2px solid #28a745;

        }

        .question_holder {
            border-top: 2px solid #fff;
        }

        
        .curQuest {
            background: #28a745;
            color: #fff !important;
        }
        .ansQuest {
            background: #28a745;
            color: #000;
        }

        .question_btngrp>button {
            background: #28a745;
            color: #fff;
        }

        .question_sec {
            background-color: #fff;
            color: #28a745;
            border-bottom: 2px solid #28a745;
            border-left: 2px solid #28a745;
            border-right: 2px solid #28a745;
        }

        .sel_ans_option {
            background: #fff;
            color: #28a745;            
            border: 2px solid #28a745;
        }

        .sel_ans_option>span {
            color: #fff;
            background: #fff;            
            border: 4px solid #e2e2e2;
        }

        .answerOptions {
            color: #fff;
            background: #28a745;            
            border: 2px solid #28a745;
        }

        .answerOptions>span {
            color: #fff;
            background: #28a745;            
            border: 4px solid #e2e2e2;
        }

        input[type='checkbox']+label {
            background-color: #f2f2f2;
            color: #000;
        }

        
        input[type='checkbox']:checked+label {
            background-color: #28a745;
            color: #fff;
        }

        .cbt_holder >*{
            background: #fff;
        }


    `


    return (
        <style>
            {color}
            {non_color}
            {modal}
            {serverLoading}
        </style>
    )
} 

export default AppStyle