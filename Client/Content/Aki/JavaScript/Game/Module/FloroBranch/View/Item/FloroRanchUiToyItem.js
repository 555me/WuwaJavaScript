"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchUiToyItem = void 0;
const UE = require("ue"),
    Macro_1 = require("../../../../../Core/Preprocessor/Macro"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence"),
    FloroRanchDefine_1 = require("../../FloroRanchDefine"),
    FloroRanchEntityDebugInfoItem_1 = require("./FloroRanchEntityDebugInfoItem"),
    FloroRanchUiItemBase_1 = require("./FloroRanchUiItemBase");
class FloroRanchUiToyItem extends FloroRanchUiItemBase_1.FloroRanchUiItemBase {
    constructor() {
        super(...arguments), this.qKu = void 0, this.UiLevelSequence = void 0, this.Zqe = () => {}, this.N8e = () => {
            this.Zqe?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UISprite],
            [8, UE.UIItem],
            [9, UE.UISprite],
            [10, UE.UITexture],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    OnBeforeCreate() {
        this.UiLevelSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this.UiLevelSequence)
    }
    async OnBeforeStartAsync() {}
    async RefreshItem() {
        var e = this.Entity.CheckGetComponent(0),
            i = this.Entity.CheckGetComponent(3).ToyData,
            t = (this.GetItem(3).SetUIActive(!1), i.GetToyQualityData()),
            t = (this.SetSpriteByPath(t.GetRaritySmallBg(), this.GetSprite(1), !0), i.GetIsUnique()),
            e = e?.Count ?? 1,
            t = (t || this.GetText(6).SetText(e.toString()), this.GetItem(5).SetUIActive(!t && 1 < e), await this.SetTextureAsync(i.GetIcon(), this.GetTexture(2)), this.GetSprite(7).SetUIActive(!i?.IsUnLock), i.GetToyRaceData());
        t && (this.GetItem(14)?.SetUIActive(!0), this.SetTextureShowUntilLoaded(t.SmallIcon, this.GetTexture(15)))
    }
    GetRewardPopTransform() {
        return this.GetRootActor().GetTransform()
    }
    async PlayShowAnim() {
        await this.RefreshItem(), this.GetItem(8).SetUIActive(!0), this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!1, !0), this.UiLevelSequence.PlaySequence("Start", !1, ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetTimeDilation())
    }
    async PlayHideAnim() {
        this.GetItem(8).SetUIActive(!1), await Promise.resolve()
    }
    async PlayNormalAnim() {
        this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!1, !0), this.UiLevelSequence.PlaySequence("Act", !1, ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetTimeDilation()), await ModelManager_1.ModelManager.FloroRanchGamePlayModel.FloroRanchTimerSystem.Wait(FloroRanchDefine_1.FLORO_RANCH_TOY_SKILL_ANIM_WAIT_TIME)
    }
    SetSelectState(e) {
        this.GetExtendToggle(0).SetToggleState(e ? 1 : 0)
    }
    BindClickCallback(e) {
        this.Zqe = e
    }
}
exports.FloroRanchUiToyItem = FloroRanchUiToyItem;
//# sourceMappingURL=FloroRanchUiToyItem.js.map