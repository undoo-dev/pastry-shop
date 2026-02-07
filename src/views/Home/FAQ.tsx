import { useState } from "react";
import Question from "../../components/Question";

const QA = [
  {
    q: "Cu cât timp înainte trebuie să plasez o comandă pentru un tort personalizat?",
    a: "Pentru torturile personalizate, recomandăm să plasați comanda cu cel puțin 3-5 zile înainte de eveniment. În perioadele aglomerate, precum sărbătorile, este indicat să comandați cu 1-2 săptămâni în avans.",
  },
  {
    q: "Există opțiuni pentru torturi fără zahăr sau pentru persoane cu intoleranțe alimentare?",
    a: "Da, avem opțiuni pentru torturi fără zahăr, precum și variante vegane sau fără gluten. Te rugăm să specifici cerințele tale speciale la momentul comenzii, iar noi ne vom asigura că tortul respectă toate nevoile tale alimentare.",
  },
  {
    q: "Oferiți livrare la domiciliu pentru comenzile de torturi?",
    a: "În prezent, nu oferim servicii de livrare la domiciliu. Toate comenzile se ridică direct din cofetăria Savora. Te așteptăm cu drag să îți ridici tortul direct de la noi!",
  },
  {
    q: "Care este procedura de depozitare a torturilor după ce le-am ridicat?",
    a: "Pentru a păstra prospețimea și calitatea torturilor, recomandăm să le depozitezi la frigider, la o temperatură între 2-5°C, și să le scoți din frigider cu aproximativ 30 de minute înainte de servire.",
  },
  {
    q: "Cum pot afla ingredientele utilizate în prăjiturile voastre?",
    a: "Pentru torturile personalizate, recomandăm să plasați comanda cu cel puțin 3-5 zile înainte de eveniment. În perioadele aglomerate, precum sărbătorile, este indicat să comandați cu 1-2 săptămâni în avans.",
  },
  {
    q: "Ce fac dacă am o alergie alimentară?",
    a: "Te rugăm să ne informezi despre orice alergie alimentară în momentul plasării comenzii. Vom face tot posibilul pentru a adapta rețeta, însă, te rugăm să reții că toate produsele noastre sunt realizate într-un mediu unde se procesează nuci, gluten și alte alergene.",
  },
  {
    q: "Pot comanda torturi pentru evenimente speciale precum nunți sau botezuri?",
    a: "Da, realizăm torturi personalizate pentru orice tip de eveniment special, inclusiv nunți, botezuri, aniversări și multe altele. Contactează-ne pentru a discuta detaliile și pentru a crea tortul perfect pentru evenimentul tău.",
  },
];

const FAQ = () => {
  const [selectedQuestion, setSelectedQuestion] = useState("");

  return (
    <div className="flex flex-col justify-start items-center">
      <h4 className="text-[32px] fancy-text">Intrebari Frecvente</h4>

      {QA.map((qa) => (
        <Question
          question={qa.q}
          answer={qa.a}
          key={qa.q}
          setSelectedQuestion={(question) => setSelectedQuestion(question)}
          selectedQuestion={selectedQuestion}
        />
      ))}

      {/* <Question question={QA[0].q} answer={QA[0].a} showQuestion={false} /> */}
    </div>
  );
};

export default FAQ;
