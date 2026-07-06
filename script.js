const recommendations = {
  alignment: {
    fast: {
      entry: {
        title: "Clear aligner assessment",
        body: "Good first route for mild crowding with a lighter budget. The site can collect photos and timeframe expectations before staff reply.",
      },
      mid: {
        title: "Invisalign with whitening finish",
        body: "Strong for patients who want straighter teeth plus a brighter final result. Finance prompts should appear before the form is submitted.",
      },
      premium: {
        title: "Invisalign with refinement plan",
        body: "Best for patients wanting more predictable cosmetic alignment with staged reviews and retention support.",
      },
    },
    balanced: {
      entry: {
        title: "Digital alignment consultation",
        body: "A conservative first step that lets staff qualify complexity before recommending the full route.",
      },
      mid: {
        title: "Invisalign consultation",
        body: "Balanced option for patients seeking a cleaner smile line without jumping straight to veneers.",
      },
      premium: {
        title: "Comprehensive smile alignment plan",
        body: "Adds long-term planning, retention, and cosmetic finishing around the alignment work.",
      },
    },
    careful: {
      entry: {
        title: "Conservative alignment review",
        body: "Useful for patients who want to improve crowding but keep treatment as minimal as possible.",
      },
      mid: {
        title: "Alignment plus enamel-safe polish",
        body: "A measured route for patients wanting gradual improvement and a natural final look.",
      },
      premium: {
        title: "Slow-paced premium aligner journey",
        body: "Ideal for patients prioritising precision, reassurance, and staged clinician reviews.",
      },
    },
  },
  brightness: {
    fast: {
      entry: {
        title: "Boutique whitening",
        body: "Best for patients wanting a quick brightness boost with a clear starting price and a short treatment window.",
      },
      mid: {
        title: "Whitening plus hygiene polish",
        body: "A stronger cosmetic refresh that combines brightness with a cleaner finish before events or photos.",
      },
      premium: {
        title: "Whitening with smile refinement review",
        body: "Pairs brightness goals with an optional bonding review if edge shape or wear is also a concern.",
      },
    },
    balanced: {
      entry: {
        title: "Whitening consultation",
        body: "Good for patients still comparing options and wanting reassurance about sensitivity and expected shades.",
      },
      mid: {
        title: "Whitening with shade planning",
        body: "Adds more expectation setting around before-and-after outcomes and follow-up support.",
      },
      premium: {
        title: "Premium whitening pathway",
        body: "Best when the patient wants a polished result with aftercare reminders and retention advice included.",
      },
    },
    careful: {
      entry: {
        title: "Sensitivity-aware whitening review",
        body: "Useful for patients who want the most cautious route and a clearer explanation of comfort trade-offs.",
      },
      mid: {
        title: "Conservative whitening plan",
        body: "A calmer, staged route with expectation setting around achievable brightness.",
      },
      premium: {
        title: "Premium conservative whitening",
        body: "For patients who want brightness gains without feeling rushed into aggressive cosmetic work.",
      },
    },
  },
  shape: {
    fast: {
      entry: {
        title: "Edge bonding consultation",
        body: "A practical route for chips and small shape corrections, especially when speed matters most.",
      },
      mid: {
        title: "Composite bonding with whitening",
        body: "Strong fit for patients wanting visible cosmetic change fast without going straight to veneers.",
      },
      premium: {
        title: "Digital smile design review",
        body: "Best for patients wanting to compare bonding and veneers with a clearer design-led outcome.",
      },
    },
    balanced: {
      entry: {
        title: "Composite repair review",
        body: "A sensible starting point for light cosmetic repairs with less financial pressure.",
      },
      mid: {
        title: "Bonding journey",
        body: "Balanced route for patients who care about edge symmetry, spacing, and a natural finish.",
      },
      premium: {
        title: "Bonding versus veneer planning",
        body: "Useful when the patient is comparing durability, finish, and total transformation level.",
      },
    },
    careful: {
      entry: {
        title: "Conservative bonding assessment",
        body: "Designed for patients who want to preserve tooth structure and understand minimal-treatment options.",
      },
      mid: {
        title: "Minimal-prep smile refinement",
        body: "A careful route that keeps treatment focused on subtle improvements rather than major change.",
      },
      premium: {
        title: "Premium conservative aesthetic plan",
        body: "Staged smile design with a strong emphasis on preserving natural teeth wherever possible.",
      },
    },
  },
  missing: {
    fast: {
      entry: {
        title: "Missing-tooth consultation",
        body: "Best first step to clarify whether implant, bridge, or other restorative options make sense clinically and financially.",
      },
      mid: {
        title: "Restorative planning plus finance review",
        body: "Adds budget guidance and sequencing so patients understand what happens first and what it may cost.",
      },
      premium: {
        title: "Implant-led smile restoration pathway",
        body: "For higher-intent patients seeking a full restorative plan with staged timelines and review checkpoints.",
      },
    },
    balanced: {
      entry: {
        title: "Restoration options explainer",
        body: "Useful for patients who want clarity before deciding whether implants are realistic for them.",
      },
      mid: {
        title: "Bridge versus implant assessment",
        body: "A balanced route that explains stability, maintenance, and cost differences in plain language.",
      },
      premium: {
        title: "Premium implant assessment",
        body: "For patients comparing aesthetics, long-term function, and phased treatment planning.",
      },
    },
    careful: {
      entry: {
        title: "Low-pressure restorative review",
        body: "A supportive first step for anxious patients or those not ready to commit to a major procedure.",
      },
      mid: {
        title: "Conservative restoration plan",
        body: "Helps patients explore slower, staged treatment with clearer reassurance on follow-up and recovery.",
      },
      premium: {
        title: "Premium phased restoration journey",
        body: "Built for patients prioritising long-term confidence, guidance, and deliberate planning over speed.",
      },
    },
  },
};

const form = document.getElementById("smile-form");
const concern = document.getElementById("concern");
const speed = document.getElementById("speed");
const budget = document.getElementById("budget");
const result = document.getElementById("matcher-result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const match = recommendations[concern.value][speed.value][budget.value];

  result.innerHTML = `
    <p class="result-label">Suggested route</p>
    <h3>${match.title}</h3>
    <p>${match.body}</p>
    <ul>
      <li>Collect patient photos and preferred contact method</li>
      <li>Show likely treatment timing and finance relevance</li>
      <li>Send staff a better-qualified lead instead of a blank enquiry</li>
    </ul>
  `;
});
