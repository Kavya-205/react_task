export const Carousel = () => {
    return (
        <>
            <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
                <div class="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                </div>
                <div class="carousel-inner">
                    <div class="carousel-item active">
                        <img src="https://www.deccanchronicle.com/h-upload/2024/07/19/1825125-untitleddesign-2024-07-19t114700706.webp" class="d-block" alt="..." width={'100%'} height={'100%'} style={{objectFit:'cover'}}/>
                    </div>
                    <div class="carousel-item">
                        <img src="https://assets.gqindia.com/photos/6613bbe678e5fa2922c27466/master/pass/Allu-Arjun-income-sources.jpg" class="d-block w-100" alt="..." />
                    </div>
                    <div class="carousel-item">
                        <img src="https://cf-images.assettype.com/indulgexpress%2F2025-04-06%2F58jp7gq6%2FGn1GQ6pXYAAn9iZ-1.jpg?rect=2%2C0%2C3840%2C2160&w=480&auto=format%2Ccompress&fit=max" class="d-block w-100" alt="..." />
                    </div>
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Next</span>
                </button>
            </div>
        </>
    )
}