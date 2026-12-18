// ==UserScript==
// @name         Minecraft Create Track Map Collapsible Menus
// @namespace    http://tampermonkey.net
// @description  Wraps Minecraft Create Track Map div.hud-panel content in an open details/summary block once post-load
// @author       Winston Sung
// @version      2026-12-18
// @match        {Your Create Track Map URL here}
// @icon         {Your Create Track Map icon here}
// @run-at       document-idle
// @grant        none
// ==/UserScript==

( function () {
	"use strict";

    // Your code here...

	function wrapPanels() {
		document
			.querySelectorAll( "div.hud-panel" )
			.forEach( function ( panel ) {
				if ( panel.querySelector( "summary" ) ) {
					return;
				}

				const h4 = panel.querySelector( "h4" );

				if ( !h4 ) {
					return;
				}

				h4.style.display = "inline-block";
				h4.style.textTransform = "none";

				/* Create <details open> and <summary> */
				const details = document.createElement( "details" );
				details.open = true;

				const summary = document.createElement( "summary" );
				summary.style.paddingInline = "8px";
				summary.style.paddingTop = "6px";

				const summaryHeight = summary.getBoundingClientRect().height;

				const contentWrapper = document.createElement( "div" );
				contentWrapper.style.maxHeight = `calc( 40vh - 20px - ${summaryHeight}px )`;
				contentWrapper.style.overflowY = "auto";
				contentWrapper.style.paddingInline = "8px";

				/* Move the existing h4 into <summary>, and <summary> into <details> */
				summary.appendChild( h4 );
				details.appendChild( summary );

				/* Move all remaining children of div.hud-panel into <div> */
				while ( panel.firstChild ) {
					contentWrapper.appendChild( panel.firstChild );
				}

				/* Move div into <details> */
				details.appendChild( contentWrapper );

				/* Place the completed <details> inside div.hud-panel */
				panel.style.paddingInline = "0";
				panel.style.paddingTop = "0";
				panel.style.maxHeight = "initial";
				panel.style.overflowY = "initial";
				panel.appendChild( details );
			} );
	}


	/* Run once immediately post-load */
	wrapPanels();

	/* Watch for dynamically injected HUD panels */
	const observer = new MutationObserver( function () {
		wrapPanels();
	} );

	observer.observe(
		document.body,
		{
			childList: true,
			subtree: true
		}
	);
} )();
