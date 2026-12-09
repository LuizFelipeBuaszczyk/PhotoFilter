
const IMAGE_WIDTH = 250;

export default class ImageEngineGateway {

    constructor() {

        WebAssembly.instantiateStreaming(fetch("engine.wasm"), {

        }).then(response => this._set_engine(response.instance));
    }

    _set_engine (instance) {
        this.engine = instance
        this.memory = this.engine.exports.memory;
        this.engine.exports.load_engine(0);

        // Ponteiros das imagens
        this.ptr_image1 = this.engine.exports.get_ptr_image(0);
        this.ptr_image2 = this.engine.exports.get_ptr_image(1);
        this.ptr_image3 = this.engine.exports.get_ptr_image(2);
    }

    _read_result_image() {
        const buffer_size = 250000;
        const view_image = new Uint8Array(this.memory.buffer, this.ptr_image3, buffer_size);
        let image_matrix = [[]];
        let row_count = 0;
        let column_count = 0;
        for (let i=0; i<view_image.length;){
            image_matrix[row_count][column_count] =
                {
                    'red': view_image[i++],
                    'green': view_image[i++],
                    'blue': view_image[i++],
                    'alpha': view_image[i++],
                };


            column_count++;

            if (column_count==IMAGE_WIDTH) {
                column_count = 0;
                row_count++;
                image_matrix.push([]);
            }
        }
        return image_matrix;
    }

    _set_image_to_buffer(image, ptr) {
        const image_buffer = new Uint8Array(image);
        const view_image = new Uint8ClampedArray(this.memory.buffer, ptr, image_buffer.length);
        view_image.set(image_buffer);
    }

    addValue(image, value) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_add_value(value);
        if (result == -1) throw "Erro ao somar valor!";

        return this._read_result_image();
    }

    subtValue(image, value) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_subt_value(value);
        if (result == -1) throw "Erro ao subtrair valor!";

        return this._read_result_image();
    }

    multiplyValue(image, value) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_multiply_value(value);
        if (result == -1) throw "Erro ao multiplicar valor!";

        return this._read_result_image();
    }

    divValue(image, value) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_div_value(value);
        if (result == -1) throw "Erro ao dividir valor!";

        return this._read_result_image();
    }

    invertHorizontal(image) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_invert_horizontal();
        if (result == -1) throw "Erro ao inverter horizontalmente!";
        return this._read_result_image();
    }

    invertVerticle(image) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_invert_vertical();
        if (result == -1) throw "Erro ao inverter verticalmente!";
        return this._read_result_image();
    }

    convolutionAverage(image, kernel_size) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_convolution_average(kernel_size);
        if (result == -1) throw "Erro ao realizar a covolução média!";
        return this._read_result_image();
    }

    convolutionMin(image, kernel_size) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_convolution_min(kernel_size);
        if (result == -1) throw "Erro ao realizar a convolução miníma!";
        return this._read_result_image();
    }

    convolutionMax(image, kernel_size) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_convolution_max(kernel_size);
        if (result == -1) throw "Erro ao realizar a convolução máxima!";
        return this._read_result_image();
    }

    convolutionMedian(image, kernel_size) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_convolution_median(kernel_size);
        if (result == -1) throw "Erro ao realizar a convolução mediana!";
        return this._read_result_image();
    }

    convolutionOrder(image, kernel_size, order_value) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_convolution_order(kernel_size, order_value);
        if (result == -1) throw "Erro ao realizar a convolução ordem!";
        return this._read_result_image()
    }

    convolutionConservativeSuavization(image, kernel_size) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_convolution_conservative_smoothing(kernel_size);
        if (result == -1) throw "Erro ao realizar a convolução suavização conservativa!";
        return this._read_result_image();
    }

    convolutionGaussian(image, kernel_size, sigma) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_convolution_gaussian(kernel_size, sigma);
        if (result == -1) throw "Erro ao realizar a convolução gaussiana!";
        return this._read_result_image();
    }

    borderPrewit(image) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_border_detection_prewit();
        if (result == -1) throw "Erro ao realizar detecção de borda prewit!";
        return this._read_result_image();
    }

    borderSobel(image) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_border_detection_sobel();
        if (result == -1) throw "Erro ao realizar detecção de borda sobel!";
        return this._read_result_image();
    }

    borderLaplacian(image) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_border_detection_laplacian();
        if (result == -1) throw "Erro ao realizar detecção de borda laplacian!";
        return this._read_result_image();
    }

    morphologicalDilatation (image, kernel_size, kernel_type){
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_morphology_dilation(kernel_size, kernel_type);
        if (result == -1) throw "Erro ao realizar operação morfológica de dilatação";
        return this._read_result_image();
    }

    morphologicalErosion (image, kernel_size, kernel_type){
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_morphology_erosion(kernel_size, kernel_type);
        if (result == -1) throw "Erro ao realizar operação morfológica de erosão";
        return this._read_result_image();
    }

    morphologicalOpening (image, kernel_size, kernel_type){
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_morphology_opening(kernel_size, kernel_type);
        if (result == -1) throw "Erro ao realizar operação morfológica de abertura";
        return this._read_result_image();
    }

    morphologicalClosing (image, kernel_size, kernel_type){
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_morphology_closing(kernel_size, kernel_type);
        if (result == -1) throw "Erro ao realizar operação morfológica de fechamento";
        return this._read_result_image();
    }

    morphologicalOutline (image, kernel_size, kernel_type){
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_morphology_outline(kernel_size, kernel_type);
        if (result == -1) throw "Erro ao realizar operação morfológica de contorno";
        return this._read_result_image();
    }

    convertToGrayScale(image){
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_convert_to_grayscale();
        if (result == -1) throw "Erro ao realizar a conversão para escala de cinza";
        return this._read_result_image();
    }

    convertToBinaryScale(image){
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_convert_to_binaryscale(128);
        if (result == -1) throw "Erro ao realizar a conversão para escala binária";
        return this._read_result_image();
    }

    // 2 Images
    addImages(image1, image2) {
        this._set_image_to_buffer(image1, this.ptr_image1);
        this._set_image_to_buffer(image2, this.ptr_image2);
        const result = this.engine.exports.image_add_image();
        if (result == -1) throw "Erro ao realizar soma entre duas imagens";
        return this._read_result_image();
    }

    subtImages(image1, image2) {
        this._set_image_to_buffer(image1, this.ptr_image1);
        this._set_image_to_buffer(image2, this.ptr_image2);
        const result = this.engine.exports.image_subt_image();
        if (result == -1) throw "Erro ao realizar subtração entre duas imagens";
        return this._read_result_image();
    }

    logicAND(image1, image2) {
        this._set_image_to_buffer(image1, this.ptr_image1);
        this._set_image_to_buffer(image2, this.ptr_image2);
        const result = this.engine.exports.image_logic_and_image();
        if (result == -1) throw "Erro ao realizar a operação lógica AND entre duas imagens";
        return this._read_result_image();
    }

    logicOR(image1, image2) {
        this._set_image_to_buffer(image1, this.ptr_image1);
        this._set_image_to_buffer(image2, this.ptr_image2);
        const result = this.engine.exports.image_logic_or_image();
        if (result == -1) throw "Erro ao realizar a operação lógica OR entre duas imagens";
        return this._read_result_image();
    }

    logicXOR(image1, image2) {
        this._set_image_to_buffer(image1, this.ptr_image1);
        this._set_image_to_buffer(image2, this.ptr_image2);
        const result = this.engine.exports.image_logic_xor_image();
        if (result == -1) throw "Erro ao realizar a operação lógica XOR entre duas imagens";
        return this._read_result_image();
    }

    logicNOT(image) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_logic_not();
        if (result == -1) throw "Erro ao realizar a operação lógica NOT na imagem";
        return this._read_result_image();
    }

    linearAverage(image1, image2) {
        this._set_image_to_buffer(image1, this.ptr_image1);
        this._set_image_to_buffer(image2, this.ptr_image2);
        const result = this.engine.exports.image_linear_average_image();
        if (result == -1) throw "Erro ao realizar a operação linear de média entre duas imagens";
        return this._read_result_image();
     }

    linearBlending(image1, image2, value) {
        this._set_image_to_buffer(image1, this.ptr_image1);
        this._set_image_to_buffer(image2, this.ptr_image2);
        const result = this.engine.exports.image_linear_blending_image(value);
        if (result == -1) throw "Erro ao realizar a operação linear blending entre duas imagens";
        return this._read_result_image();
    }

    equalizeHistogram(image) {
        this._set_image_to_buffer(image, this.ptr_image1);
        const result = this.engine.exports.image_histogram_equalize();
        if (result == -1) throw "Erro ao equalizar histograma da imagem"
        return this._read_result_image();
    }
}
