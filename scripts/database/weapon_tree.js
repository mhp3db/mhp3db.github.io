var base = "";
function getBase(currentName){
	base = currentName;
	for(var name in data){
		var weapon = data[name];
		if(weapon["UpgradesTo"] != null && weapon["UpgradesTo"].includes(currentName)){
			getBase(name);
			break;
		}
	}
	return base;
}

function createTree(currentName, tree, selectedWeapon, n){
	let li = document.createElement("li");
	let group = document.createElement("span");
	let line = document.createElement("span");
	let expander = document.createElement("span");
	let text = document.createElement("span");
	let ul = document.createElement("ul");
	
	for(var name in data){
		var weapon = data[name];
		if(name == currentName){
			if(weapon["UpgradesTo"] != null){
				for(var upgrade of weapon["UpgradesTo"]){
					createTree(upgrade, ul, selectedWeapon, n+1);
				}
				expander.classList.add("expander");
			}
			else expander.classList.add("empty-expander");
			break;
		}
	}
	ul.classList.add("nested");
	expander.id = currentName;
	text.textContent = currentName;
	text.classList.add("link");
	text.id = currentName;
	text.addEventListener("click", function(event){
		filterTable("Clear");
		showMoreInfo(event, data);
	});
	if(currentName == selectedWeapon) text.classList.add("selected");
	group.classList.add("tree-group");
	if(n > 0){
		line.classList.add("expander-line");
		line.innerHTML = "&angrt;";
	}
	group.appendChild(line);
	group.appendChild(expander);
	group.appendChild(text);
	if(data[currentName]["Craft"]){
		let craftable = document.createElement("span");
		craftable.textContent = "Craftable";
		craftable.classList.add("craftable");
		group.appendChild(craftable);
	}
	li.append(group);
	li.appendChild(ul);
	tree.appendChild(li);
}

function toggleWeapon(currentName, selectedWeapon){
	var toggler = document.getElementsByClassName("expander");
	for(let i = 0; i < toggler.length; i++){
		if(toggler[i].id == currentName && currentName != selectedWeapon){
			toggler[i].click();
		}
	}
	for(var name in data){
		var weapon = data[name];
		if(weapon["UpgradesTo"] != null && weapon["UpgradesTo"].includes(currentName)){
			toggleWeapon(name, selectedWeapon);
			break;
		}
	}
	return base;
}

function weaponTree(){
	let currentName = active_row.id;
	var base_weapons = [];
	for(var name in data){
		var base = getBase(name);
		if(!base_weapons.includes(base)) base_weapons.push(base);
	}

	let tree = document.getElementById("weapon_tree");
	tree.innerHTML = "";
	for(var base of base_weapons) createTree(base, tree, currentName, 0);
	var toggler = document.getElementsByClassName("expander");
	for(let i = 0; i < toggler.length; i++){
		toggler[i].addEventListener("click", function() {
			this.parentElement.parentElement.querySelector(".nested").classList.toggle("active");
			this.classList.toggle("expanded");
		});
	}
	toggleWeapon(currentName, currentName);
}