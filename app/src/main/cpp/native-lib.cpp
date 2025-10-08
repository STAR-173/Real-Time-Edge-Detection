#include <jni.h>
#include <opencv2/opencv.hpp>
using namespace cv;

extern "C"
JNIEXPORT jbyteArray JNICALL
Java_com_example_realtimeedgeviewer_MainActivity_processFrameJNI(
        JNIEnv* env,
        jobject,
        jbyteArray frameData,
        jint width,
        jint height) {

    jbyte* dataPtr = env->GetByteArrayElements(frameData, nullptr);
    Mat frame(height, width, CV_8UC4, (unsigned char*)dataPtr);

    Mat gray;
    cvtColor(frame, gray, COLOR_RGBA2GRAY);

    Mat edges;
    Canny(gray, edges, 50, 150);

    Mat output;
    cvtColor(edges, output, COLOR_GRAY2RGBA);

    jbyteArray outArray = env->NewByteArray(width * height * 4);
    env->SetByteArrayRegion(outArray, 0, width * height * 4, (jbyte*)output.data);

    env->ReleaseByteArrayElements(frameData, dataPtr, 0);
    return outArray;
}
