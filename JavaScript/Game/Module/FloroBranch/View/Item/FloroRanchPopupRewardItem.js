"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchPopupRewardItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    BezierCurve_1 = require("../../../../Render/Utils/BezierCurve"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    FloroRanchDefine_1 = require("../../FloroRanchDefine");
class FloroRanchPopupRewardItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.IsPlayingBezier = !1, this.RRu = !1, this.ST1 = void 0, this.dYi = Vector_1
            .Vector.Create(), this.fDe = Vector_1.Vector.Create(), this.cz = Vector_1.Vector.Create(), this
            .vSu = new BezierCurve_1.BeizerQuadraticCurve, this.ae = 0, this.r1t = 0, this.c_e = 0, this.Cqu =
            void 0, this.pqu = void 0, this.SPe = void 0, this.Wzc = void 0, this.Nqa = void 0, this.Fqa =
            void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UIArtText]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.GetArtText(2),
            e = (this.Wzc = e.GetArtTextData(), []),
            i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("TextData_NumH2"),
            i = (e.push(ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.LGUIArtTextData, (e, i) => {
                e && e.IsValid() || Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 78,
                    "FloroRanchPopupRewardItem 找不到artTextData：TextData_NumH2"), this.Nqa = e
            }, 100, this.MemoryTag)), ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                "TextData_NumH3"));
        e.push(ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.LGUIArtTextData, (e, i) => {
            e && e.IsValid() || Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 78,
                "FloroRanchPopupRewardItem 找不到artTextData：TextData_NumH3"), this.Fqa = e
        }, 100, this.MemoryTag)), await Promise.all(e)
    }
    InitCurve(e) {
        this.ST1 = e
    }
    Tick(e) {
        var i;
        this.RRu ? (this.ae += e, i = this.ST1.GetFloatValue(this.ae / this.r1t), Vector_1.Vector.Lerp(this.dYi,
                    this.fDe, i, this.cz), this.GetRootItem()
                .SetUIWorldLocation(this.cz.ToUeVectorOld()), (this.ae >= this.r1t + this.c_e || ModelManager_1
                    .ModelManager.FloroRanchGamePlayModel.IsSkip) && (this.GetRootItem()
                    .SetUIWorldLocation(this.fDe.ToUeVectorOld()), this.wRu(), this.pqu?.())) : this
            .IsPlayingBezier && (i = this.ae / this.r1t, i = this.vSu.GetPos(1 < (i *= i) ? 1 : i), this
                .GetRootItem()
                .SetUIWorldLocation(i.ToUeVectorOld()), this.ae += e, this.ae >= this.r1t || ModelManager_1
                .ModelManager.FloroRanchGamePlayModel.IsSkip) && (this.GetRootItem()
                .SetUIWorldLocation(this.fDe.ToUeVectorOld()), this.Cqu?.(), this.ySu())
    }
    PopupReward(e, i, t) {
        ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsSkip ? t?.() : (this.dYi = e, this.fDe = i, this
            .ae = 0, this.r1t = FloroRanchDefine_1.FLORO_RANCH_REWARD_POPUP_TIME, this.c_e = ModelManager_1
            .ModelManager.FloroRanchGamePlayModel.GetPopupRewardStayTime(), this.GetArtText(2)
            .SetUIActive(!0), this.RRu = !0, this.GetRootItem()
            .SetUIWorldLocation(e.ToUeVectorOld()), this.pqu = t)
    }
    PlayBezierCurve(e, i, t) {
        ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsSkip ? t?.() : (this.dYi = e, this.fDe = i, this
            .ae = 0, this.r1t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetBezierCurveTime(),
            this.GetArtText(2)
            .SetUIActive(!1), e = this.fDe.X > this.dYi.X ? FloroRanchDefine_1
            .floroRanchRewardRightDirection : FloroRanchDefine_1.floroRanchRewardLeftDirection, this.vSu
            .InitByFactor(this.dYi, this.fDe, e, FloroRanchDefine_1.FLORO_RANCH_BEZIER_FACTOR,
                FloroRanchDefine_1.FLORO_RANCH_BEZIER_CENTER_FACTOR), this.IsPlayingBezier = !0, this.Cqu =
            t)
    }
    Refresh(e, i) {
        var t = this.GetArtText(2);
        t.SetUIActive(!0), t.SetText(e.toString()), e >= FloroRanchDefine_1
            .FLORO_RANCH_POPUP_REWARD_RED_COIN_COUNT ? t.SetArtTextData(this.Fqa) : e >= FloroRanchDefine_1
            .FLORO_RANCH_POPUP_REWARD_YELLOW_COIN_COUNT ? t.SetArtTextData(this.Nqa) : t.SetArtTextData(this
                .Wzc), this.GetTexture(0)
            .SetUIActive(!1), this.SetTextureByPath(i, this.GetTexture(1))
    }
    PlayShowRewardAnim() {
        this.SPe || (this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())), this
            .GetRootItem()
            .SetUIActive(!0), this.SPe.PlayLevelSequenceByName("Start")
    }
    async PlayHideRewardAnim() {
        this.SPe || (this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())), await this
            .SPe.PlaySequenceAsync("Hide", new CustomPromise_1.CustomPromise)
            .then(() => {
                this.GetRootItem()
                    .SetUIActive(!1)
            })
    }
    async PlayCloseRewardAnim() {
        this.SPe || (this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())), await this
            .SPe.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
            .then(() => {
                this.GetRootItem()
                    .SetUIActive(!1)
            })
    }
    FollowPosition(e) {
        this.GetRootItem()
            .SetUIWorldLocation(e.ToUeVectorOld())
    }
    OnBeforeDestroy() {
        this.ySu(), this.wRu()
    }
    ySu() {
        this.ae = 0, this.r1t = 0, this.Cqu = void 0, this.IsPlayingBezier = !1
    }
    wRu() {
        this.ae = 0, this.r1t = 0, this.RRu = !1
    }
}
exports.FloroRanchPopupRewardItem = FloroRanchPopupRewardItem;
//# sourceMappingURL=FloroRanchPopupRewardItem.js.map
