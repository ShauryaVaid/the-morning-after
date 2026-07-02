"use client";

interface DialogueBoxProps {
  onStart?: () => void;
}

export default function DialogueBox({ onStart }: DialogueBoxProps) {
  return (
    <div className="dialogueCard">

      <div className="onlineDot" />

      <h1>
        Hi, I'm Doug 👋
      </h1>

      <p>
        Nice to meet you.
      </p>

      <p>
        How may I help you today?
      </p>

      <button onClick={onStart}>
        Let's Begin →
      </button>

      <style jsx>{`

        .dialogueCard{

            width:390px;

            min-height:250px;

            background:rgba(255,255,255,.08);

            backdrop-filter:blur(20px);

            border-radius:30px;

            border:1px solid rgba(255,255,255,.12);

            padding:35px;

            box-shadow:
            0 20px 50px rgba(0,0,0,.35),
            0 0 35px rgba(61,126,255,.12);

            position:relative;

        }

        .onlineDot{

            width:12px;

            height:12px;

            background:#43ff88;

            border-radius:50%;

            position:absolute;

            top:22px;

            right:22px;

            box-shadow:0 0 12px #43ff88;

        }

        h1{

            font-size:33px;

            margin-bottom:18px;

            font-weight:700;

            color:white;

        }

        p{

            color:#cfd9ff;

            line-height:1.8;

            font-size:18px;

            margin-top:8px;

        }

        button{

            margin-top:28px;

            width:180px;

            height:52px;

            border:none;

            border-radius:18px;

            background:#3b82f6;

            color:white;

            font-size:17px;

            cursor:pointer;

            transition:.3s;

        }

        button:hover{

            transform:translateY(-3px);

            background:#4d91ff;

        }

      `}</style>

    </div>
  );
}