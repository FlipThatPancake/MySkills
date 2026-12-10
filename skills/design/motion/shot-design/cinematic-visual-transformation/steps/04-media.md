# Prepare playback media

Use a numbered frame sequence when playback needs direct access to authored images or the project explicitly calls for frames. Export from Blender or sample the source video. Use a consistent size and crop, zero-pad names, and make the first and last states reachable. Choose the sampling rate by comparing motion at delivery size. Fast moves may need more samples than holds. For evenly sampled motion, record the frame rate and ordered files. For unequal holds or irregular sampling, record timestamps or explicit progress positions so timing survives export.

Use compressed video when timed playback and transfer size matter. For controlled seeking, test the encoded video on target devices before choosing it over direct frame access. Browser-native motion can stay live when it already meets the delivery requirements.

Choose the poster and the reduced-motion state. Export for the display size and check total transfer and decoded image memory on representative devices. Review the first, last, and beat frames after export, and check ordering, dimensions, and timing against the source.
