"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerUtils = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    GuessJokerDefine_1 = require("./GuessJokerDefine");
class GuessJokerUtils {
    static ServerPlayerTransToClient(e) {
        return e === Protocol_1.Aki.Protocol.VXm.Proto_Who ? 0 : 1
    }
    static ServerUseSkillTransToClient(e) {
        return e === Protocol_1.Aki.Protocol.HXm.Proto_Use
    }
    static LogCardsGlobalIndex(e, r = "") {
        var a = [];
        for (const t of e) a.push(t.GetGlobalIndex());
        Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, r + ": cards index", ["globalIndexList", a
            .join(",")
        ])
    }
    static LogCardsIdList(e, r = "") {
        var a = [];
        for (const t of e) a.push(t.Data.Id);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, r + ": cards ids", ["idList", a.join(",")])
    }
    static CalculateCardLayoutInfo(r, e) {
        var e = (0, GuessJokerDefine_1.getCardPositionConfig)(e),
            a = e.Spacing,
            t = e.Size ?? 1,
            o = e.Alpha ?? 1,
            s = UiLayer_1.UiLayer.UiRootItem.GetHeight(),
            i = e.PositionRate * s / 100,
            n = [],
            u = [],
            l = [];
        let C = 0;
        for (let e = 0; e < r; e++) {
            var c = t * (0, GuessJokerDefine_1.calculateCardScaleByIndex)(e, r),
                d = (u.push(c), (0, GuessJokerDefine_1.calculateCardRotation)(e, r)),
                d = (l.push(d), GuessJokerDefine_1.GUESS_JOKER_CARD_WIDTH * c);
            0 === e ? C += d : C += a + d
        }
        let g = -C / 2;
        for (let e = 0; e < r; e++) {
            var f = GuessJokerDefine_1.GUESS_JOKER_CARD_WIDTH * u[e];
            0 === e ? g += f / 2 : g += a + f / 2, n.push({
                X: g,
                Y: i,
                Scale: u[e],
                Rotation: l[e],
                Alpha: o
            }), g += f / 2
        }
        return n
    }
    static GetPlotConfig(r, a, t) {
        r = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerAiPlotConfig(r, a, t);
        if (r) {
            a = r.PlotIdList;
            if (0 !== a.length) {
                t = r.Id;
                const o = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetLastUsedPlotId(t);
                let e = a;
                r = (e = 0 === (e = void 0 !== o && 1 < a.length ? a.filter(e => e !== o) : e)
                    .length ? a : e)[Math.floor(Math.random() * e.length)];
                return ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerPlotConfig(r)
            }
        }
    }
    static CalculateNpcState(e, r = 0) {
        var a = ModelManager_1.ModelManager.GuessJokerGamePlayModel;
        if (!a) return 0;
        var t = a.GetHandCardsByPlayer(1),
            o = t.length,
            s = a.GetHandCardsByPlayer(0)
            .length,
            i = t.some(e => 1 === e.Type);
        let n = !1;
        0 < r && (t = a.GetCardDataById(r)) && (n = 1 === t.Type);
        let u = 0;
        switch (e) {
            case 1:
                u = o > GuessJokerUtils.GetJokerParamConfig("GuessJokerBeChooseAiCardCount") ? 2 : 1;
                break;
            case 2:
                u = 0 === o || n ? 3 : o <= GuessJokerUtils.GetJokerParamConfig("GuessJokerBeDrawAiCardCount") &&
                    i ? 4 : 0;
                break;
            case 3:
                u = o > GuessJokerUtils.GetJokerParamConfig("GuessJokerDrawAiCardCount") ? 5 : 6;
                break;
            case 4:
                u = 0 === s || n ? 8 : s <= GuessJokerUtils.GetJokerParamConfig("GuessJokerDrawAiCardCount") ? 7 :
                0;
                break;
            default:
                u = 0
        }
        return u
    }
    static GetPlayerGetCardState(e) {
        var r = ModelManager_1.ModelManager.GuessJokerGamePlayModel;
        if (!r) return 12;
        var a = r.GetHandCardsByPlayer(0)
            .length,
            t = r.GetHandCardsByPlayer(1)
            .length;
        let o = !1;
        return 0 < e && (r = r.GetCardDataById(e)) && (o = 1 === r.Type), 0 === t || o ? 11 : a <= GuessJokerUtils
            .GetJokerParamConfig("GuessJokerBeDrawPlayerCardCount") ? 10 : 12
    }
    static GetOtherPlayerType(e) {
        return 1 === e ? 0 : 1
    }
    static GetCameraNameByCameraId(e) {
        e = ConfigManager_1.ConfigManager.UiCameraAnimationConfig.GetUiCameraMappingConfigById(e);
        if (void 0 !== e) return e.ViewName
    }
    static GetCameraSettingNameByCameraId(e) {
        e = ConfigManager_1.ConfigManager.UiCameraAnimationConfig.GetUiCameraMappingConfigById(e);
        if (void 0 !== e) return e.DefaultUiCameraSettingsName
    }
    static GetJokerParamConfig(e) {
        e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerParam(e);
        return void 0 === e ? 0 : e.Value
    }
}
exports.GuessJokerUtils = GuessJokerUtils;
//# sourceMappingURL=GuessJokerUtils.js.map
