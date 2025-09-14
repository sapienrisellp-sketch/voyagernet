var $portfolio;
var $masonry_block;
var $portfolio_selectors;
var $blog;

$(document).ready(function () {

    // Show Animated Counters
    animatecounters();
    /*==============================================================*/
    //Smooth Scroll - START CODE
    /*==============================================================*/
    jQuery('.inner-top').smoothScroll({
        speed: 900,
        offset: -68
    });
    /*==============================================================*/
    //Smooth Scroll - END CODE
    /*==============================================================*/

    /*==============================================================*/
    //Set Resize Header Menu - START CODE
    /*==============================================================*/
    SetResizeHeaderMenu();
    /*==============================================================*/
    //Set Resize Header Menu - END CODE
    /*==============================================================*/

    /*==============================================================*/
    //For shopping cart- START CODE
    /*==============================================================*/
    var isMobile = false;
    var isiPhoneiPad = false;

    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        isMobile = true;
    }
    if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        isiPhoneiPad = true;
    }
    if (!isMobile) {
        jQuery(".top-cart a.shopping-cart, .cart-content").hover(function () {
            jQuery(".cart-content").css('opacity', '1');
            jQuery(".cart-content").css('visibility', 'visible');
        }, function () {
            jQuery(".cart-content").css('opacity', '0');
            jQuery(".cart-content").css('visibility', 'hidden');
        });
    }
    if (isiPhoneiPad) {
        jQuery(".video-wrapper").css('display', 'none');
    }

    jQuery(".top-cart a.shopping-cart").click(function () {
        //$('.navbar-collapse').collapse('hide');

        if ($('.cart-content').css('visibility') == 'visible') {
            jQuery(".cart-content").css('opacity', '0');
            jQuery(".cart-content").css('visibility', 'hidden');
        }
        else {
            jQuery(".cart-content").css('opacity', '1');
            jQuery(".cart-content").css('visibility', 'visible');

        }
    });

    /*==============================================================*/
    //Shrink nav on scroll - START CODE
    /*==============================================================*/

    if ($(window).scrollTop() > 10) {
        $('nav').addClass('shrink-nav');
    } else {
        $('nav').removeClass('shrink-nav');
    }
    /*==============================================================*/
    //Shrink nav on scroll - END CODE
    /*==============================================================*/


    /*==============================================================*/
    //Portfolio - START CODE
    /*==============================================================*/
    if (Modernizr.touch) {
        // show the close overlay button
        $(".close-overlay").removeClass("hidden");
        // handle the adding of hover class when clicked
        $(".porfilio-item").click(function (e) {
            if (!$(this).hasClass("hover")) {
                $(this).addClass("hover");
            }
        });
        // handle the closing of the overlay
        $(".close-overlay").click(function (e) {
            e.preventDefault();
            e.stopPropagation();
            if ($(this).closest(".porfilio-item").hasClass("hover")) {
                $(this).closest(".porfilio-item").removeClass("hover");
            }
        });
    } else {
        // handle the mouseenter functionality
        $(".porfilio-item").mouseenter(function () {
            $(this).addClass("hover");
        })
        // handle the mouseleave functionality
        .mouseleave(function () {
            $(this).removeClass("hover");
        });
    }

    // use for portfolio sotring with masonry

    $portfolio = $('.masonry-items');
    $portfolio.imagesLoaded(function () {
        $portfolio.isotope({
            itemSelector: 'li',
            layoutMode: 'masonry'
        });
    });

    // use for simple masonry ( for example home-photography.html page )

    $masonry_block = $('.masonry-block-items');
    $masonry_block.imagesLoaded(function () {
        $masonry_block.isotope({
            itemSelector: 'li',
            layoutMode: 'masonry'
        });
    });

    $portfolio_selectors = $('.portfolio-filter > li > a');
    $portfolio_selectors.on('click', function () {
        $portfolio_selectors.parent().removeClass('active');
        $(this).parent().addClass('active');
        var selector = $(this).attr('data-filter');
        $portfolio.isotope({ filter: selector });
        return false;
    });
    $blog = $('.blog-masonry');
    $blog.imagesLoaded(function () {

        //ISOTOPE FUNCTION - FILTER PORTFOLIO FUNCTION
        $blog.isotope({
            itemSelector: '.blog-listing',
            layoutMode: 'masonry'
        });
    });
    $(window).resize(function () {
        setTimeout(function () {
            $portfolio.isotope('layout');
            $blog.isotope('layout');
            $masonry_block.isotope('layout');
        }, 500);
    });
    /*==============================================================*/
    //Portfolio - END CODE
    /*==============================================================*/
jQuery(".invoice .reference input[type='checkbox']").each(function(index, element) {
		$(this).change(function() {
			var v = $(this).val();
			if($(this).is(':checked')){
				switch(v) {
					case "Already Registered Agent":
						$("#agent").removeClass("hide");
					break;
					case "Exhibition & Trade Event":
						$("#event").removeClass("hide");
					break;
					case "Trade Reference":
						$("#trade").removeClass("hide");
					break;
					case "E-Mail Marketing":
						$("#email").removeClass("hide");
					break;
					case "Social Media":
						$("#social").removeClass("hide");
					break;
					case "Campaign":
						$("#campaign").removeClass("hide");
					break;
					case "Others":
						$("#others").removeClass("hide");
					break;
					case "1st Quarter After Launch":
						$("#quarter1st").removeClass("hide");
					break;
					case "2nd Quarter After Launch":
						$("#quarter2nd").removeClass("hide");
					break;
					case "1st Annum":
						$("#annum").removeClass("hide");
					break;
				}
			}
			else {
				switch(v) {
					case "Already Registered Agent":
						$("#agent").addClass("hide");
					break;
					case "Exhibition & Trade Event":
						$("#event").addClass("hide");
					break;
					case "Trade Reference":
						$("#trade").addClass("hide");
					break;
					case "E-Mail Marketing":
						$("#email").addClass("hide");
					break;
					case "Social Media":
						$("#social").addClass("hide");
					break;
					case "Campaign":
						$("#campaign").addClass("hide");
					break;
					case "Others":
						$("#others").addClass("hide");
					break;
					case "1st Quarter After Launch":
						$("#quarter1st").addClass("hide");
					break;
					case "2nd Quarter After Launch":
						$("#quarter2nd").addClass("hide");
					break;
					case "1st Annum":
						$("#annum").addClass("hide");
					break;
				}
			}
		});
	});
	jQuery(".invoice .project-volumn input[type='checkbox']").each(function(index, element) {
		$(this).change(function() {
			var v = $(this).val();
			if($(this).is(':checked')){
				switch(v) {
					case "1st Quarter After Launch":
						$("#quarter1st").removeClass("hide");
					break;
					case "2nd Quarter After Launch":
						$("#quarter2nd").removeClass("hide");
					break;
					case "1st Annum":
						$("#annum").removeClass("hide");
					break;
				}
			}
			else {
				switch(v) {
					case "1st Quarter After Launch":
						$("#quarter1st").addClass("hide");
					break;
					case "2nd Quarter After Launch":
						$("#quarter2nd").addClass("hide");
					break;
					case "1st Annum":
						$("#annum").addClass("hide");
					break;
				}
			}
		});
	});
	jQuery(".increase").click(function() {
		if($(".secondupload").hasClass("hide")){
			$(".secondupload").removeClass("hide");
		}
		else if($(".thirdupload").hasClass("hide")){
			$(".thirdupload").removeClass("hide");
			$(this).addClass("hide");
		}
	});
	jQuery(".decrease").click(function() {
		if(!$(".thirdupload").hasClass("hide")){
			$(".thirdupload").addClass("hide");
			$(".increase").removeClass("hide");
		}
		else if(!$(".secondupload").hasClass("hide")){
			$(".secondupload").addClass("hide");
		}
	});
});

function animatecounters() {
    /*==============================================================*/
    //Counter Number - START CODE
    /*==============================================================*/
    jQuery({ ValuerHbcO: 0 }).delay(0).animate({ ValuerHbcO: 312 },
    {
        duration: 2000,
        easing: "swing",
        step: function () {

            $("#anim-number-pizza").text(Math.ceil(this.ValuerHbcO));
        }
    });
    jQuery({ ValuerHbcO: 0 }).delay(0).animate({ ValuerHbcO: 58497 },
    {
        duration: 3500,
        easing: "swing",
        step: function () {
            $("#anim-number-client").text(Math.ceil(this.ValuerHbcO));
        }
    });
	//$("#anim-number-client").html('58497');
	
    jQuery({ ValuerHbcO: 0 }).delay(0).animate({ ValuerHbcO: 480 },
    {
        duration: 2000,
        easing: "swing",
        step: function () {
            $("#anim-number-projects").text(Math.ceil(this.ValuerHbcO));
        }
    });
    jQuery({ ValuerHbcO: 0 }).delay(0).animate({ ValuerHbcO: 600 },
    {
        duration: 2000,
        easing: "swing",
        step: function () {
            $("#anim-number-comments").text(Math.ceil(this.ValuerHbcO));
        }
    });
    jQuery({ ValuerHbcO: 0 }).delay(0).animate({ ValuerHbcO: 450 },
    {
        duration: 2000,
        easing: "swing",
        step: function () {
            $("#counter1").text(Math.ceil(this.ValuerHbcO));
        }
    });
    jQuery({ ValuerHbcO: 0 }).delay(0).animate({ ValuerHbcO: 687 },
    {
        duration: 2000,
        easing: "swing",
        step: function () {
            $("#counter2").text(Math.ceil(this.ValuerHbcO));
        }
    });
    jQuery({ ValuerHbcO: 0 }).delay(0).animate({ ValuerHbcO: 835 },
    {
        duration: 2000,
        easing: "swing",
        step: function () {
            $("#counter3").text(Math.ceil(this.ValuerHbcO));
        }
    });
    jQuery({ ValuerHbcO: 0 }).delay(0).animate({ ValuerHbcO: 450 },
    {
        duration: 2000,
        easing: "swing",
        step: function () {
            $("#counter4").text(Math.ceil(this.ValuerHbcO));
        }
    });
    jQuery({ ValuerHbcO: 0 }).delay(0).animate({ ValuerHbcO: 875 },
    {
        duration: 2000,
        easing: "swing",
        step: function () {
            $("#counter5").text(Math.ceil(this.ValuerHbcO));
        }
    });
    jQuery({ ValuerHbcO: 0 }).delay(0).animate({ ValuerHbcO: 458 },
    {
        duration: 2000,
        easing: "swing",
        step: function () {
            $("#counter6").text(Math.ceil(this.ValuerHbcO));
        }
    });
    jQuery({ ValuerHbcO: 0 }).delay(0).animate({ ValuerHbcO: 696 },
    {
        duration: 2000,
        easing: "swing",
        step: function () {
            $("#counter7").text(Math.ceil(this.ValuerHbcO));
        }
    });
    /*==============================================================*/
    //Counter Number - END CODE
    /*==============================================================*/
}

var inViewchart = false;
var inViewanimnumberpizza = false;
var inViewanimnumberclient = false;
var inViewanimnumberprojects = false;
var inViewanimnumbercomments = false;
var inViewcounter1 = false;
var inViewcounter2 = false;
var inViewcounter3 = false;
var inViewcounter4 = false;
var inViewcounter5 = false;
var inViewcounter6 = false;
var inViewcounter7 = false;

function isScrolledIntoView(elem) {
    try {
        var docViewTop = $(window).scrollTop();
        var docViewBottom = docViewTop + $(window).height();

        var elemTop = $(elem).offset().top;
        var elemBottom = elemTop + $(elem).height();

        return ((elemTop <= docViewBottom) && (elemBottom >= docViewTop));
    }
    catch (ex) {
        return false;
    }


}



/*==============================================================*/
//Navigation - START CODE
/*==============================================================*/
// Shrink nav on scroll
$(window).scroll(function () {
    if ($(window).scrollTop() > 10) {
        $('nav').addClass('shrink-nav');
    } else {
        $('nav').removeClass('shrink-nav');
    }

    //Animate Elements in view position
    if (isScrolledIntoView('.chart')) {
        if (inViewchart == false) {
            inViewchart = true;

            $(".chart").each(function () {
                try {
                    $(this).data('easyPieChart').update(0);
                    $(this).data('easyPieChart').update($(this).attr("data-percent"));
                }
                catch (ex) { }
            });

            $(".chart2").each(function () {
                try {
                    $(this).data('easyPieChart').update(0);
                    $(this).data('easyPieChart').update($(this).attr("data-percent"));
                }
                catch (ex) { }
            });
        }
    }


    if (isScrolledIntoView('#anim-number-pizza')) {
        if (inViewanimnumberpizza == false) {
            inViewanimnumberpizza = true;
            animatecounters();
        }

    }

    if (isScrolledIntoView('#anim-number-projects')) {
        if (inViewanimnumberprojects == false) {
            inViewanimnumberprojects = true;

            animatecounters();
        }

    }

    if (isScrolledIntoView('#anim-number-comments')) {
        if (inViewanimnumbercomments == false) {
            inViewanimnumbercomments = true;

            animatecounters();
        }
    }

    if (isScrolledIntoView('#counter1')) {
        if (inViewcounter1 == false) {
            inViewcounter1 = true;

            animatecounters();
        }
    }

    if (isScrolledIntoView('#counter2')) {
        if (inViewcounter2 == false) {
            inViewcounter2 = true;

            animatecounters();
        }
    }

    if (isScrolledIntoView('#counter3')) {
        if (inViewcounter3 == false) {
            inViewcounter3 = true;

            animatecounters();
        }
    }

    if (isScrolledIntoView('#counter4')) {
        if (inViewcounter4 == false) {
            inViewcounter4 = true;

            animatecounters();
        }
    }

    if (isScrolledIntoView('#counter5')) {
        if (inViewcounter5 == false) {
            inViewcounter5 = true;
            animatecounters();
        }
    }

    if (isScrolledIntoView('#counter6')) {
        if (inViewcounter6 == false) {
            inViewcounter6 = true;
            animatecounters();
        }
    }
    if (isScrolledIntoView('#counter7')) {
        if (inViewcounter7 == false) {
            inViewcounter7 = true;
            animatecounters();
        }
    }

	$(".destination-list").each(function(index, element) {
        $(this).mouseover(function(){
			if(!$(this).hasClass("active")){
				$(".destination-list.active").removeClass("active");
				$(this).addClass("active");
			}
		});
    });

});
// Resize Header Menu
function SetResizeHeaderMenu() {}
/*==============================================================*/
//Navigation - END CODE
/*==============================================================*/
