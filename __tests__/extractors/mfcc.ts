import TestData from "../TestData";
var utilities = require("../../dist/node/utilities");

// Setup
var mfcc = require("../../dist/node/extractors/mfcc");

describe("mfcc", () => {
  test("should return correct mfcc value given a valid signal", (done) => {
    var en = mfcc({
      sampleRate: 44100,
      bufferSize: 512,
      ampSpectrum: TestData.VALID_AMPLITUDE_SPECTRUM,
      melFilterBank: utilities.createMelFilterBank(26, 44100, 512),
    });

    const expectedValues = [
      3.076455436181277, 2.5565520159699884, 1.864636942001278,
      1.233438801664315, 0.49874239397207276, 0.0912053770178115,
      -0.20628812081865758, -0.44247507856451496, -0.3251151473542447,
      -0.37648026143783236, -0.5565873676915236, -0.5248312991566205,
      -0.6219052700801574,
    ];

    expect(expectedValues.length).toEqual(en.length);

    for (var index in en) {
      expect(Math.abs(en[index] - expectedValues[index])).toBeLessThanOrEqual(
        1e-15
      );
    }

    done();
  });

  test("should return only 3 correct mfcc values given a valid signal", (done) => {
    var en = mfcc({
      sampleRate: 44100,
      bufferSize: 512,
      ampSpectrum: TestData.VALID_AMPLITUDE_SPECTRUM,
      melFilterBank: utilities.createMelFilterBank(26, 44100, 512),
      numberOfMFCCCoefficients: 3,
    });

    const expectedValues = [
      3.076455436181277, 2.5565520159699884, 1.864636942001278,
    ];

    expect(expectedValues.length).toEqual(en.length);

    for (var index in en) {
      expect(Math.abs(en[index] - expectedValues[index])).toBeLessThanOrEqual(
        1e-15
      );
    }

    done();
  });

  test("should return only 40 correct mfcc values given a valid signal", (done) => {
    var en = mfcc({
      sampleRate: 44100,
      bufferSize: 512,
      ampSpectrum: TestData.VALID_AMPLITUDE_SPECTRUM,
      melFilterBank: utilities.createMelFilterBank(40, 44100, 512),
      numberOfMFCCCoefficients: 40,
    });

    const expectedValues = [
      3.0885387726593763, 2.6064592001892333, 2.0210370351998033,
      1.5459342401027751, 0.9730504762775737, 0.6944558335486353,
      0.47944031183312275, 0.2529798442877, 0.3215526155175682,
      0.18594330625989214, -0.10199348135899061, -0.14328968875796502,
      -0.26023635146623403, -0.2884261783059076, -0.13372389000487084,
      -0.17134768164866584, -0.14039289494434531, -0.1329240862700449,
      -0.42092955743674876, -0.570476935219701, -0.6847512842083495,
      -0.8980501991829674, -0.8694002516156519, -0.8388131581190763,
      -0.8270606034045801, -0.6625601840243726, -0.6853821930684983,
      -0.7160743559804887, -0.5968012319414097, -0.6794127593250399,
      -0.771815555364087, -0.8284917357163759, -1.0413209629190914,
      -1.1352391634433334, -1.224185692657745, -1.3756148505742423,
      -1.2508777732204497, -1.0646802634606995, -0.8493321699400691,
      -0.3985144232286859,
    ];

    expect(expectedValues.length).toEqual(en.length);

    for (var index in en) {
      expect(Math.abs(en[index] - expectedValues[index])).toBeLessThanOrEqual(
        1e-15
      );
    }

    done();
  });

  test("should throw an error when passed an empty object", (done) => {
    try {
      var en = mfcc({});
    } catch (e) {
      done();
    }
  });

  test("should throw an error when not passed anything", (done) => {
    try {
      var en = mfcc();
    } catch (e) {
      done();
    }
  });

  test("should throw an error when passed something invalid", (done) => {
    try {
      var en = mfcc({ signal: "not a signal" });
    } catch (e) {
      done();
    }
  });
});
