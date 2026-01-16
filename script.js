	
	//$(window).resize(function() {

	//	alert('hi');
	
	//}).resize();
	
	VMKM = {

		clock: 0,
		
		canClickControls: true,
	
		height: 0,
		width: 0,
		centerY: 0,
		centerX: 0,
		globalOffsetY: -30,
		globalOffsetX: 0,
		
		currentQuote: 0,
		quotesPaused: false,
		
		elems: ['sorcerer-hat', 'thanks-text', 'separator', 'messages', 'footer'],
		elemPositionsY: [-600, 10, 105, 171, 310], //from center
		elemPositionsX: [-515, -125, -333, -370, -200], //from center
		
	}
	
	function setElemPositions() {
	
		for(var e in VMKM.elems) {
		
			var elem = VMKM.elems[e];
			var topPos = VMKM.centerY + VMKM.elemPositionsY[e] + VMKM.globalOffsetY;
			var leftPos = VMKM.centerX + VMKM.elemPositionsX[e] + VMKM.globalOffsetX;
			
			$('#' + elem).css('top', topPos).css('left', leftPos);
		
		}
	
	}
	
	function getNextQuote() {
		
		if(VMKM.currentQuote == VMKM.quotes.length - 1) {
		
			VMKM.currentQuote = 0;
		
		} else {
		
			VMKM.currentQuote++;
		
		}
		
		displayQuote(VMKM.currentQuote, true);
	
	}
	
	function getPrevQuote() {
	
		if(VMKM.currentQuote == 0) {
		
			VMKM.currentQuote = VMKM.quotes.length - 1;
		
		} else {
		
			VMKM.currentQuote--;
		
		}
		
		displayQuote(VMKM.currentQuote, true);
	
	}
	
	function displayQuote(index, animate) {
	
		if(animate) {
	
			$('#spotlight > p').fadeOut(500, function() {
			
				$('#spotlight > p').html(VMKM.quotes[index][0] + '<span> - ' + VMKM.quotes[index][1] + '</span>').fadeIn(400, function() {
				
					VMKM.canClickControls = true;
				
				});
			
			});
			
		} else {
		
			$('#spotlight > p').html(VMKM.quotes[index][0] + '<span> - ' + VMKM.quotes[index][1] + '</span>');
		
		}
	
	}
	
	function startClock() {
	
		VMKM.clock = window.setTimeout(function() { getNextQuote(); resetClock(); }, 4500);
	
	}
	
	function resetClock() {
	
		window.clearTimeout(VMKM.clock);
		startClock();
	
	}
	
	function stopClock() {
	
		if(VMKM.clock != 0) {
		
			window.clearTimeout(VMKM.clock);
			
		}
		
		VMKM.clock = 0;
	
	}
	
	function disableControlClicks() {
	
		VMKM.canClickControls = false;
	
	}
	
	function initializeEvents() {
	
		$('#messages').hover(function() {

			stopClock();
		
		}, function() {
		
			startClock();
		
		});
		
		$('#arrow-left').click(function() {
		
			if(VMKM.canClickControls) {
			
				VMKM.canClickControls = false;
				stopClock();
				getPrevQuote();
				
			}
		
		});
		
		$('#arrow-right').click(function() {
		
			if(VMKM.canClickControls) {
			
				VMKM.canClickControls = false;
				stopClock();
				getNextQuote();
				
			}
			
		});
	
	}
	
	$('document').ready(function() {
	
		//Calculate basic window information for setting element positions.
		VMKM.height = $(window).height();
		VMKM.width = $(window).width();
		VMKM.centerY = VMKM.height / 2;
		VMKM.centerX = VMKM.width / 2;
		
		//Get first quote index.
		VMKM.currentQuote = Math.floor(Math.random() * VMKM.quotes.length);
		
		//Set the position of all of the elements.
		setElemPositions();
		
		//Put first quote on screen.
		displayQuote(VMKM.currentQuote, false);
		
		//Start clock to rotate quotes.
		startClock();
		
		//Initialize hover and click events.
		initializeEvents();
		
	});