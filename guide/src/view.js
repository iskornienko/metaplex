import example from "../examples/input.json";
export function controls(el, run, load) {
  el.innerHTML =
    "<button>Try an invalid split</button> <button>Show sample</button>";
  el.firstChild.onclick = () => {
    const data = structuredClone(example);
    if (data?.properties?.creators?.[0]) data.properties.creators[0].share = 43;
    load(data);
    document.querySelector("details").open = true;
  };
  el.lastChild.onclick = () => document.querySelector("#reset").click();
}
export function display(main, tools, data) {
  main.replaceChildren();
  const title = document.createElement("strong");
  title.textContent = data.name + " / " + data.feePercent + "% royalty";
  const strip = document.createElement("div");
  strip.style.gap = "0";
  main.append(title, strip);
  data.creators.forEach(({ address, share }, i) => {
    const block = document.createElement("div");
    block.style.cssText =
      "height:90px;width:" +
      share +
      "%;background:hsl(" +
      (250 + i * 73) +
      " 60% 48%);border-right:2px solid var(--paper)";
    strip.append(block);
    const row = document.createElement("article");
    row.textContent = address;
    const b = document.createElement("strong");
    b.textContent = share + "%";
    row.append(b);
    main.append(row);
  });
  return "Shares balance · format checks only · no wallet or chain connection";
}
