#include <emscripten.h>
#include <stdint.h>

#include "arithmetic.h"
#include "invertion.h"
#include "convolution.h"
#include "grayscale.h"
#include "segmentation.h"
#include "border.h"
#include "logic.h"
#include "linear.h"
#include "histogram.h"
#include "morphology.h"

#include "types.h"

#define MAX_LENGTH 250
#define MAX_WIDTH 250
#define MAX_IMAGES 3
#define PIXELS_PER_IMAGE (MAX_WIDTH * MAX_WIDTH)

static Image IMAGE_BUFFER[MAX_IMAGES];
static Pixel pixels_image[MAX_IMAGES][PIXELS_PER_IMAGE];

EMSCRIPTEN_KEEPALIVE
int load_engine(uint8_t *buffer) {
    for (int i = 0; i < MAX_IMAGES; i++) {
        int pixel_count = 0;
        int base_offset = i * PIXELS_PER_IMAGE * 4;
        int end_offset = base_offset + (PIXELS_PER_IMAGE * 4);

        Pixel *pixels = pixels_image[i];

        for (int j = base_offset; j < end_offset; ) {
            pixels[pixel_count].red   = &buffer[j++];
            pixels[pixel_count].green = &buffer[j++];
            pixels[pixel_count].blue  = &buffer[j++];
            pixels[pixel_count].alpha = &buffer[j++];
            pixel_count++;
        }

        IMAGE_BUFFER[i].rows = MAX_LENGTH;
        IMAGE_BUFFER[i].columns = MAX_WIDTH;
        IMAGE_BUFFER[i].pixels = pixels;
    }
    return 0;
}

EMSCRIPTEN_KEEPALIVE
int get_ptr_image(int choice) {
    int total_size = MAX_LENGTH * MAX_WIDTH * 4;

    return total_size * choice;
}

EMSCRIPTEN_KEEPALIVE
int image_add_value(int value) {
    return add_value(value, &IMAGE_BUFFER[0], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_subt_value(int value) {
    return subt_value(value, &IMAGE_BUFFER[0], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_multiply_value(int value) {
    return multiply_value(value, &IMAGE_BUFFER[0], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_div_value(int value) {
    return div_value(value, &IMAGE_BUFFER[0], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_invert_horizontal() {
    return invert_horizontal(&IMAGE_BUFFER[0], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_invert_vertical() {
    return invert_vertical(&IMAGE_BUFFER[0], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_convolution_average(int kernel_size) {
    return convolution_average(&IMAGE_BUFFER[0], kernel_size, &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_convolution_min(int kernel_size) {
    return convolution_min(&IMAGE_BUFFER[0], kernel_size, &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_convolution_max(int kernel_size) {
    return convolution_max(&IMAGE_BUFFER[0], kernel_size, &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_convolution_median(int kernel_size) {
    return convolution_median(&IMAGE_BUFFER[0], kernel_size, &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_convolution_order(int kernel_size, int order_value) {
    return convolution_order(&IMAGE_BUFFER[0], kernel_size, order_value, &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_convolution_conservative_smoothing(int kernel_size) {
    return convolution_conservative_smoothing(&IMAGE_BUFFER[0], kernel_size, &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_convolution_gaussian(int kernel_size, int sigma) {
    return convolution_gaussian(&IMAGE_BUFFER[0], kernel_size, sigma, &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_convert_to_grayscale() {
    return grayscale_convertion_average(&IMAGE_BUFFER[0], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_convert_to_binaryscale(int treshold) {
    return segmentation_treshold(&IMAGE_BUFFER[0], &IMAGE_BUFFER[2], treshold);
}

EMSCRIPTEN_KEEPALIVE
int image_border_detection_prewit() {
    return border_detection_prewit(&IMAGE_BUFFER[0], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_border_detection_sobel() {
    return border_detection_sobel(&IMAGE_BUFFER[0], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_border_detection_laplacian() {
    return border_detection_lapaclian(&IMAGE_BUFFER[0], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_add_image() {
    return add_image(&IMAGE_BUFFER[0], &IMAGE_BUFFER[1], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_subt_image() {
    return subt_image(&IMAGE_BUFFER[0], &IMAGE_BUFFER[1], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_logic_and_image() {
    return logic_and(&IMAGE_BUFFER[0], &IMAGE_BUFFER[1], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_logic_or_image() {
    return logic_or(&IMAGE_BUFFER[0], &IMAGE_BUFFER[1], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_logic_xor_image() {
    return logic_xor(&IMAGE_BUFFER[0], &IMAGE_BUFFER[1], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_logic_not() {
    return logic_not(&IMAGE_BUFFER[0], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_linear_average_image() {
    return linear_average(&IMAGE_BUFFER[0], &IMAGE_BUFFER[1], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_linear_blending_image(float value) {
    return linear_blending(&IMAGE_BUFFER[0], &IMAGE_BUFFER[1], value, &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_histogram_equalize() {
    return equalize_histogram(&IMAGE_BUFFER[0], &IMAGE_BUFFER[2]);
}

EMSCRIPTEN_KEEPALIVE
int image_morphology_dilation(int kernel_size, int kernel_type) {
    return morpho_dilation(&IMAGE_BUFFER[0], &IMAGE_BUFFER[2], kernel_size, kernel_type);
}

EMSCRIPTEN_KEEPALIVE
int image_morphology_erosion(int kernel_size, int kernel_type) {
    return morpho_erosion(&IMAGE_BUFFER[0], &IMAGE_BUFFER[2], kernel_size, kernel_type);
}

EMSCRIPTEN_KEEPALIVE
int image_morphology_opening(int kernel_size, int kernel_type) {
    return morpho_opening(&IMAGE_BUFFER[0], &IMAGE_BUFFER[1], &IMAGE_BUFFER[2], kernel_size, kernel_type);
}

EMSCRIPTEN_KEEPALIVE
int image_morphology_closing(int kernel_size, int kernel_type) {
    return morpho_closing(&IMAGE_BUFFER[0], &IMAGE_BUFFER[1], &IMAGE_BUFFER[2], kernel_size, kernel_type);
}

EMSCRIPTEN_KEEPALIVE
int image_morphology_outline(int kernel_size, int kernel_type) {
    return morpho_outline(&IMAGE_BUFFER[0], &IMAGE_BUFFER[1], &IMAGE_BUFFER[2], kernel_size, kernel_type);
}
