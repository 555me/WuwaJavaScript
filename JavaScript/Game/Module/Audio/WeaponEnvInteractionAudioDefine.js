"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.interactionItemInfos = exports.cyberGrassFoliageArray = exports.InteractionItemInfo = void 0;
class InteractionItemInfo {
    constructor(e, a, _) {
        this.Foliages = void 0, this.StaticMeshes = void 0, this.AudioKey = void 0, this.Foliages = e, this
            .StaticMeshes = a, this.AudioKey = _
    }
}
exports.InteractionItemInfo = InteractionItemInfo, exports.cyberGrassFoliageArray = new Set([
    "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/FT/FT_Small3_Gra_04AS.FT_Small3_Gra_04AS",
    "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/FT/FT_Small3_Gra_04BS.FT_Small3_Gra_04BS",
    "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/FT/FT_Small3_Gra_04CS.FT_Small3_Gra_04CS",
    "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/FT/FT_Small3_Gra_04DS.FT_Small3_Gra_04DS",
    "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/FT/FT_Small3_Gra_04ES.FT_Small3_Gra_04ES",
    "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/FT/FT_Small3_Gra_04FS.FT_Small3_Gra_04FS",
    "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/TianWenTai/Common/Foliage/FT/FT_Small3_Obs_Gra_01AS.FT_Small3_Obs_Gra_01AS",
    "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/TianWenTai/Common/Foliage/FT/FT_Small3_Obs_Gra_01BS.FT_Small3_Obs_Gra_01BS",
    "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/TianWenTai/Common/Foliage/FT/FT_Small3_Obs_Gra_01CS.FT_Small3_Obs_Gra_01CS",
    "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/TianWenTai/Common/Foliage/FT/FT_Small3_Obs_Gra_01DS.FT_Small3_Obs_Gra_01DS"
]);
const cyberGrassStaticMeshArray = new Set([
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_08BM.SM_Com3_Gra_08BM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_08CM.SM_Com3_Gra_08CM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_08DM.SM_Com3_Gra_08DM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_09AM.SM_Com3_Gra_09AM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_09BM.SM_Com3_Gra_09BM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_09CM.SM_Com3_Gra_09CM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_09DM.SM_Com3_Gra_09DM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_10AM.SM_Com3_Gra_10AM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_10BM.SM_Com3_Gra_10BM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_11AM.SM_Com3_Gra_11AM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_11BM.SM_Com3_Gra_11BM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_11CM.SM_Com3_Gra_11CM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_11DM.SM_Com3_Gra_11DM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_12AM.SM_Com3_Gra_12AM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_13AM.SM_Com3_Gra_13AM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_13BM.SM_Com3_Gra_13BM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_13CM.SM_Com3_Gra_13CM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_13DM.SM_Com3_Gra_13DM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_14AM.SM_Com3_Gra_14AM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_14BM.SM_Com3_Gra_14BM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_14CM.SM_Com3_Gra_14CM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_14DM.SM_Com3_Gra_14DM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_15AM.SM_Com3_Gra_15AM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_15BM.SM_Com3_Gra_15BM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_15CM.SM_Com3_Gra_15CM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_15DM.SM_Com3_Gra_15DM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_15EM.SM_Com3_Gra_15EM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_15FM.SM_Com3_Gra_15FM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_15GM.SM_Com3_Gra_15GM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_15HM.SM_Com3_Gra_15HM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_16AM.SM_Com3_Gra_16AM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_17AM.SM_Com3_Gra_17AM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_17BM.SM_Com3_Gra_17BM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_17CM.SM_Com3_Gra_17CM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_18AM.SM_Com3_Gra_18AM",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/Common/Foliage/Mesh/SM_Com3_Gra_18BM.SM_Com3_Gra_18BM"
    ]),
    CYBER_GRASS_AUDIO_KEY = "play_interact_cyber_grass_cut",
    phantomBlastGrassFoliageArray = new Set([
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/RiLingGuan/Foliage/FT/FT_Small3_Dai_Gra_02BS.FT_Small3_Dai_Gra_02BS",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/RiLingGuan/Foliage/FT/FT_Small3_Dai_Gra_03BS.FT_Small3_Dai_Gra_03BS",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/RiLingGuan/Foliage/FT/FT_Small3_Dai_Gra_04BS.FT_Small3_Dai_Gra_04BS",
        "/Game/Aki/Scene/Assets/Levels/LaHaiLuo/RiLingGuan/Foliage/FT/FT_Small3_Dai_Gra_05AS.FT_Small3_Dai_Gra_05AS"
    ]),
    PHANTOM_BLAST_GRASS_AUDIO_KEY = "play_sfx_gp_vegetation_cut_phantomblast_grass";
exports.interactionItemInfos = [new InteractionItemInfo(exports.cyberGrassFoliageArray, cyberGrassStaticMeshArray,
    CYBER_GRASS_AUDIO_KEY), new InteractionItemInfo(phantomBlastGrassFoliageArray, void 0,
    PHANTOM_BLAST_GRASS_AUDIO_KEY)];
//# sourceMappingURL=WeaponEnvInteractionAudioDefine.js.map
