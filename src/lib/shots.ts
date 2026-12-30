import type { StaticImageData } from "next/image";
import tatami1 from "@/assets/full/tatami/1.webp";
import tatami2 from "@/assets/full/tatami/2.webp";
import tatami3 from "@/assets/full/tatami/3.webp";
import tatami4 from "@/assets/full/tatami/4.webp";
import tatami5 from "@/assets/full/tatami/5.webp";
import tatamiM1 from "@/assets/full/tatami/m1.webp";
import tatamiM2 from "@/assets/full/tatami/m2.webp";
import tatamiM3 from "@/assets/full/tatami/m3.webp";
import tatamiM4 from "@/assets/full/tatami/m4.webp";
import tatamiM5 from "@/assets/full/tatami/m5.webp";
import tatamiM6 from "@/assets/full/tatami/m6.webp";
import tatamiM7 from "@/assets/full/tatami/m7.webp";
import tatamiM8 from "@/assets/full/tatami/m8.webp";
import jobRadar1 from "@/assets/full/job-radar/1.webp";
import jobRadar2 from "@/assets/full/job-radar/2.webp";
import jobRadar3 from "@/assets/full/job-radar/3.webp";
import jobRadar4 from "@/assets/full/job-radar/4.webp";
import jobRadar5 from "@/assets/full/job-radar/5.webp";
import jobRadarM1 from "@/assets/full/job-radar/m1.webp";
import jobRadarM2 from "@/assets/full/job-radar/m2.webp";
import jobRadarM3 from "@/assets/full/job-radar/m3.webp";
import jobRadarM4 from "@/assets/full/job-radar/m4.webp";
import jobRadarM5 from "@/assets/full/job-radar/m5.webp";
import jobRadarM6 from "@/assets/full/job-radar/m6.webp";
import jobRadarM7 from "@/assets/full/job-radar/m7.webp";
import jobRadarM8 from "@/assets/full/job-radar/m8.webp";
import jobRadarM9 from "@/assets/full/job-radar/m9.webp";
import jobRadarM10 from "@/assets/full/job-radar/m10.webp";
import jobRadarM11 from "@/assets/full/job-radar/m11.webp";
import jobRadarM12 from "@/assets/full/job-radar/m12.webp";
import rempart1 from "@/assets/full/rempart/1.webp";
import rempart2 from "@/assets/full/rempart/2.webp";
import rempart3 from "@/assets/full/rempart/3.webp";
import rempart4 from "@/assets/full/rempart/4.webp";
import rempartM1 from "@/assets/full/rempart/m1.webp";
import rempartM2 from "@/assets/full/rempart/m2.webp";
import rempartM3 from "@/assets/full/rempart/m3.webp";
import rempartM4 from "@/assets/full/rempart/m4.webp";
import rempartM5 from "@/assets/full/rempart/m5.webp";
import rempartM6 from "@/assets/full/rempart/m6.webp";
import carriv1 from "@/assets/full/carriv/1.webp";
import carriv2 from "@/assets/full/carriv/2.webp";
import carriv3 from "@/assets/full/carriv/3.webp";
import carriv4 from "@/assets/full/carriv/4.webp";
import carriv5 from "@/assets/full/carriv/5.webp";
import carrivM1 from "@/assets/full/carriv/m1.webp";
import carrivM2 from "@/assets/full/carriv/m2.webp";
import carrivM3 from "@/assets/full/carriv/m3.webp";
import carrivM4 from "@/assets/full/carriv/m4.webp";
import carrivM5 from "@/assets/full/carriv/m5.webp";
import carrivM6 from "@/assets/full/carriv/m6.webp";
import carrivM7 from "@/assets/full/carriv/m7.webp";
import carrivM8 from "@/assets/full/carriv/m8.webp";
import carrivM9 from "@/assets/full/carriv/m9.webp";
import carrivM10 from "@/assets/full/carriv/m10.webp";
import carrivM11 from "@/assets/full/carriv/m11.webp";
import carrivM12 from "@/assets/full/carriv/m12.webp";
import sanade1 from "@/assets/full/sanade/1.webp";
import sanade2 from "@/assets/full/sanade/2.webp";
import sanade3 from "@/assets/full/sanade/3.webp";
import sanade4 from "@/assets/full/sanade/4.webp";
import sanadeM1 from "@/assets/full/sanade/m1.webp";
import sanadeM2 from "@/assets/full/sanade/m2.webp";
import sanadeM3 from "@/assets/full/sanade/m3.webp";
import sanadeM4 from "@/assets/full/sanade/m4.webp";
import sanadeM5 from "@/assets/full/sanade/m5.webp";
import sanadeM6 from "@/assets/full/sanade/m6.webp";
import sanadeM7 from "@/assets/full/sanade/m7.webp";
import tatami from "@/assets/shots/tatami.jpg";
import tatamiM from "@/assets/shots/tatami-m.jpg";
import jobRadar from "@/assets/shots/job-radar.jpg";
import jobRadarM from "@/assets/shots/job-radar-m.jpg";
import rempart from "@/assets/shots/rempart.jpg";
import rempartM from "@/assets/shots/rempart-m.jpg";
import carriv from "@/assets/shots/carriv.jpg";
import carrivM from "@/assets/shots/carriv-m.jpg";
import sanade from "@/assets/shots/sanade.jpg";
import sanadeM from "@/assets/shots/sanade-m.jpg";

export interface Page {
  /** Le haut de la page, affiché tout de suite. */
  top: StaticImageData;
  /** La page entière, en morceaux de 3000 px qui se chevauchent de 4 px. */
  full: StaticImageData[];
  /** Où commence chaque bloc et le blanc qui le précède, en largeurs de page : la visite s'arrête là. */
  stops: [number, number][];
}

/**
 * Les vraies pages des projets, en données de démonstration : aucun vrai client.
 * `wide` : version ordinateur, 2400 px de large. `narrow` : version téléphone,
 * 1170 px. Une seule image par page dépasserait la limite du WebP, d'où les
 * morceaux. `top` et le premier morceau doivent coïncider.
 */
export const shots: Record<string, { wide: Page; narrow: Page }> = {
  tatami: {
    wide: {
      top: tatami,
      full: [tatami1, tatami2, tatami3, tatami4, tatami5],
      stops: [[0.1117, 0.096], [0.5225, 0.033], [0.6942, 0.1], [0.8817, 0.068], [0.945, 0.027], [1.4017, 0.107], [1.4638, 0.028], [1.9725, 0.11], [2.0362, 0.028], [2.5267, 0.105], [2.5888, 0.027], [3.0442, 0.111], [3.1096, 0.031], [3.5842, 0.11], [3.655, 0.043], [4.165, 0.114], [4.2942, 0.118], [4.4208, 0.028], [4.9496, 0.106], [5.12, 0.04], [5.6433, 0.048], [5.9308, 0.211], [6.0604, 0.033], [6.0896, 0.021], [6.1513, 0.027]],
    },
    narrow: {
      top: tatamiM,
      full: [tatamiM1, tatamiM2, tatamiM3, tatamiM4, tatamiM5, tatamiM6, tatamiM7, tatamiM8],
      stops: [[0.1761, 0.097], [0.3923, 0.186], [0.9709, 0.102], [1.3333, 0.091], [1.5521, 0.075], [1.7487, 0.144], [2.4103, 0.08], [2.7897, 0.226], [3.247, 0.058], [3.4504, 0.087], [3.6333, 0.062], [6.7103, 0.087], [6.9265, 0.179], [7.1932, 0.068], [7.6821, 0.091], [9.2256, 0.159], [9.5889, 0.069], [9.8906, 0.109], [10.3265, 0.111], [10.6, 0.15], [10.7009, 0.046], [10.8803, 0.103], [11.2838, 0.13], [11.7897, 0.086], [12.4598, 0.322], [12.8872, 0.136], [13.2376, 0.138], [13.6538, 0.145], [14.253, 0.326], [14.5744, 0.128], [14.8111, 0.133], [14.9829, 0.119], [15.2248, 0.134], [15.4615, 0.121], [15.6333, 0.121], [15.8846, 0.2], [16.0325, 0.062], [17.1769, 0.091], [17.5692, 0.249], [17.9051, 0.074], [18.1, 0.103], [18.1906, 0.056], [18.4641, 0.104], [18.5556, 0.058], [18.712, 0.047], [18.9231, 0.189]],
    },
  },
  "job-radar": {
    wide: {
      top: jobRadar,
      full: [jobRadar1, jobRadar2, jobRadar3, jobRadar4, jobRadar5],
      stops: [[0.6942, 0.092], [0.8354, 0.05], [1.4538, 0.077], [1.49, 0.024], [1.5246, 0.024], [1.6083, 0.095], [1.9525, 0.083], [2.4071, 0.116], [2.9775, 0.181], [3.515, 0.185], [3.6696, 0.04], [4.11, 0.024], [4.2042, 0.096], [4.8688, 0.161], [4.9437, 0.046], [4.9879, 0.018], [5.0854, 0.081], [5.4308, 0.061], [5.5971, 0.044], [5.6288, 0.019]],
    },
    narrow: {
      top: jobRadarM,
      full: [jobRadarM1, jobRadarM2, jobRadarM3, jobRadarM4, jobRadarM5, jobRadarM6, jobRadarM7, jobRadarM8, jobRadarM9, jobRadarM10, jobRadarM11, jobRadarM12],
      stops: [[2.1154, 0.236], [2.2051, 0.059], [2.465, 0.121], [4.4034, 0.07], [6.0761, 0.371], [6.1692, 0.066], [6.5821, 0.385], [6.6726, 0.061], [6.8923, 0.067], [7.0154, 0.084], [7.0897, 0.072], [7.1846, 0.05], [7.3205, 0.117], [8.4718, 0.256], [8.5615, 0.056], [8.7769, 0.079], [8.9744, 0.084], [9.0487, 0.071], [9.1444, 0.05], [9.2778, 0.11], [11.6436, 0.533], [13.441, 0.464], [13.5299, 0.058], [13.7231, 0.125], [13.8, 0.074], [13.9359, 0.078], [14.0128, 0.074], [14.1521, 0.07], [14.2282, 0.074], [14.3641, 0.074], [14.5009, 0.134], [14.5897, 0.046], [14.6385, 0.046], [14.7615, 0.046], [14.8359, 0.046], [14.8846, 0.046], [15.0077, 0.046], [15.0812, 0.048], [15.1308, 0.046], [15.2043, 0.048], [15.2538, 0.046], [15.3274, 0.048], [15.3769, 0.046], [15.4504, 0.048], [15.5, 0.047], [15.5735, 0.048], [15.6231, 0.047], [15.7462, 0.053], [16.2419, 0.475], [16.5504, 0.059], [16.6368, 0.046], [16.8128, 0.157], [21.1436, 0.087], [21.5949, 0.302], [25.453, 0.463], [25.6769, 0.162], [25.7923, 0.069], [26.0274, 0.124], [26.1342, 0.077], [26.2265, 0.05], [26.3684, 0.119], [26.4821, 0.069], [26.7145, 0.119], [26.8282, 0.069], [27.3479, 0.406], [27.4197, 0.067], [28.5949, 0.198], [28.7111, 0.059], [28.8632, 0.127], [28.9615, 0.061], [29.0453, 0.052], [29.1282, 0.05], [29.2077, 0.055], [29.2889, 0.052], [29.4667, 0.161], [29.5393, 0.068]],
    },
  },
  rempart: {
    wide: {
      top: rempart,
      full: [rempart1, rempart2, rempart3, rempart4],
      stops: [[0.095, 0.103], [0.35, 0.068], [0.46, 0.031], [0.6171, 0.026], [0.6987, 0.073], [0.7512, 0.032], [1.3967, 0.053], [1.4763, 0.029], [1.5362, 0.029], [2.1017, 0.03], [2.1733, 0.051], [2.2333, 0.043], [3.5346, 0.025], [3.5796, 0.026], [3.7754, 0.035], [3.8408, 0.036], [3.9171, 0.025], [4.3842, 0.02], [4.7742, 0.025]],
    },
    narrow: {
      top: rempartM,
      full: [rempartM1, rempartM2, rempartM3, rempartM4, rempartM5, rempartM6],
      stops: [[0.0786, 0.081], [0.394, 0.099], [0.9709, 0.071], [1.7556, 0.061], [1.9838, 0.067], [2.0564, 0.073], [2.6957, 0.072], [3.041, 0.068], [5.5453, 0.066], [5.7145, 0.077], [5.853, 0.095], [12.3556, 0.056], [12.5154, 0.055]],
    },
  },
  carriv: {
    wide: {
      top: carriv,
      full: [carriv1, carriv2, carriv3, carriv4, carriv5],
      stops: [[0.08, 0.072], [1.1575, 0.09], [1.5333, 0.041], [1.5729, 0.02], [1.8992, 0.098], [1.9825, 0.03], [2.2679, 0.04], [2.6012, 0.045], [2.6533, 0.052], [3.2262, 0.045], [3.5942, 0.059], [3.6567, 0.05], [4.2804, 0.092], [4.7396, 0.078], [4.9863, 0.067], [5.2242, 0.048]],
    },
    narrow: {
      top: carrivM,
      full: [carrivM1, carrivM2, carrivM3, carrivM4, carrivM5, carrivM6, carrivM7, carrivM8, carrivM9, carrivM10, carrivM11, carrivM12],
      stops: [[0.2803, 0.194], [0.7556, 0.107], [1.006, 0.055], [1.2436, 0.081], [1.6915, 0.167], [1.9145, 0.059], [2.041, 0.095], [3.7444, 0.162], [3.8308, 0.061], [3.9581, 0.055], [4.2521, 0.072], [4.3769, 0.099], [4.6658, 0.069], [5.165, 0.285], [5.2547, 0.054], [5.5282, 0.056], [5.8333, 0.089], [5.9299, 0.05], [6.135, 0.059], [6.341, 0.056], [6.5983, 0.115], [7.4949, 0.308], [8.2026, 0.085], [8.4094, 0.109], [8.5803, 0.068], [8.7453, 0.06], [8.8077, 0.061], [9.3239, 0.278], [9.4111, 0.063], [9.665, 0.097], [9.7462, 0.05], [9.9402, 0.078], [10.1838, 0.073], [10.3803, 0.09], [10.9735, 0.126], [11.0607, 0.05], [11.2581, 0.068], [11.4991, 0.073], [11.6838, 0.078], [11.812, 0.101], [12.5077, 0.126], [12.665, 0.155], [12.753, 0.054], [12.9692, 0.074], [13.2231, 0.091], [13.3085, 0.052], [13.4299, 0.059], [13.665, 0.074], [13.9889, 0.1], [14.1513, 0.078], [14.5427, 0.057], [14.8667, 0.05], [15.2402, 0.057], [15.3094, 0.056], [15.4632, 0.056], [15.5547, 0.059], [16.4239, 0.155], [16.5111, 0.062], [16.706, 0.066], [17.4923, 0.051], [17.5607, 0.06], [17.7043, 0.048], [18.2735, 0.114], [18.6744, 0.056], [19.1068, 0.182], [19.2632, 0.121], [19.3556, 0.059], [19.5744, 0.074], [19.8692, 0.069], [20.0453, 0.05], [20.459, 0.092], [20.5308, 0.055], [20.7974, 0.049], [20.8923, 0.079], [21.1171, 0.056], [21.1915, 0.049], [21.453, 0.047], [21.5487, 0.079], [22.1205, 0.05], [22.2179, 0.079], [22.5085, 0.05], [22.7692, 0.05], [22.8675, 0.079], [23.1017, 0.067], [23.8325, 0.647], [23.9291, 0.057], [24.1444, 0.074], [24.3111, 0.061], [24.3923, 0.074], [24.5145, 0.091], [24.6838, 0.054], [24.7692, 0.082], [26.6615, 0.229], [26.7761, 0.091], [27.0085, 0.062], [27.1846, 0.08], [27.4051, 0.097], [27.6538, 0.226], [27.788, 0.049], [27.9333, 0.072], [28.1282, 0.085], [28.3162, 0.133], [28.4009, 0.058], [28.4846, 0.055], [28.5667, 0.055], [28.6496, 0.055], [28.735, 0.05], [28.8162, 0.05], [28.8991, 0.047], [28.9812, 0.049], [29.1265, 0.123], [29.212, 0.059], [29.294, 0.052], [29.5188, 0.123], [29.6103, 0.056], [29.6957, 0.056], [29.8444, 0.131], [29.9291, 0.058], [30.1385, 0.189]],
    },
  },
  sanade: {
    wide: {
      top: sanade,
      full: [sanade1, sanade2, sanade3, sanade4],
      stops: [[0.1092, 0.095], [0.1671, 0.023], [0.2963, 0.029], [0.3558, 0.025], [0.4446, 0.033], [1.0867, 0.134], [1.1787, 0.021], [1.3388, 0.145], [1.6433, 0.136], [1.9221, 0.137], [2.1796, 0.135], [2.6142, 0.131], [2.9067, 0.132], [2.9479, 0.018], [3.0812, 0.044], [3.4433, 0.132], [3.75, 0.023], [3.8712, 0.022], [4.0442, 0.133], [4.5117, 0.141], [4.6642, 0.024], [4.7875, 0.098]],
    },
    narrow: {
      top: sanadeM,
      full: [sanadeM1, sanadeM2, sanadeM3, sanadeM4, sanadeM5, sanadeM6, sanadeM7],
      stops: [[0.2282, 0.128], [0.3838, 0.07], [0.6299, 0.074], [0.8769, 0.088], [1.0726, 0.053], [1.2282, 0.079], [2.6564, 0.183], [3.0752, 0.291], [3.1624, 0.058], [3.3846, 0.049], [3.5547, 0.073], [3.6983, 0.05], [3.8385, 0.056], [4.1291, 0.27], [4.2179, 0.061], [4.4385, 0.049], [4.659, 0.13], [4.9068, 0.053], [4.965, 0.058], [5.1043, 0.109], [5.2, 0.054], [5.2573, 0.058], [5.7368, 0.308], [5.8299, 0.06], [6.0444, 0.062], [6.2162, 0.063], [6.3137, 0.067], [8.0111, 0.256], [8.1017, 0.054], [8.2222, 0.05], [8.4077, 0.087], [8.5795, 0.056], [8.7265, 0.123], [8.8154, 0.056], [8.9291, 0.062], [9.141, 0.108], [9.5162, 0.277], [9.6145, 0.061], [9.9368, 0.09], [11.2342, 0.264], [11.3231, 0.061], [11.5419, 0.051], [11.7803, 0.073], [13.1291, 0.084], [13.6615, 0.083], [13.9624, 0.053], [14.2496, 0.267], [14.341, 0.056], [14.5624, 0.051], [14.7496, 0.091], [15.0077, 0.062], [15.4444, 0.292], [15.8564, 0.092], [16.241, 0.251], [16.3761, 0.054], [16.4607, 0.053]],
    },
  },
};
