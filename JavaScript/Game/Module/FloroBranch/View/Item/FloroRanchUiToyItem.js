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
    FloroRanchToyLevelItem_1 = require("./FloroRanchToyLevelItem"),
    FloroRanchUiItemBase_1 = require("./FloroRanchUiItemBase");
class FloroRanchUiToyItem extends FloroRanchUiItemBase_1.FloroRanchUiItemBase {
    constructor() {
        super(...arguments), this.qKu = void 0, this.UiLevelSequence = void 0, this.ToyLevelItem = void 0, this
            .Zqe = () => {}, this.N8e = () => {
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
            [15, UE.UITexture],
            [16, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    OnBeforeCreate() {
        this.UiLevelSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this
            .UiLevelSequence)
    }
    async OnBeforeStartAsync() {
        this.ToyLevelItem = new FloroRanchToyLevelItem_1.FloroRanchToyLevelItem, await this.ToyLevelItem
            .CreateByActorAsync(this.GetItem(16)
                .GetOwner())
    }
    async RefreshItem() {
        var e = this.Entity.CheckGetComponent(0),
            i = this.Entity.CheckGetComponent(3),
            t = i.ToyData,
            s = (this.GetItem(3)
                .SetUIActive(!1), t.GetToyQualityData()),
            s = (this.SetSpriteByPath(s.GetRaritySmallBg(), this.GetSprite(1), !0), t.GetIsUnique()),
            e = e?.Count ?? 1,
            s = (s || this.GetText(6)
                .SetText(e.toString()), this.GetItem(5)
                .SetUIActive(!s && 1 < e), await this.SetTextureAsync(t.GetIcon(), this.GetTexture(2)),
                ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData()
                ?.IsToyUnlocked(t.Id) ?? !0),
            e = (this.GetSprite(7)
                .SetUIActive(!s), t.GetToyRaceData()),
            s = (e && (this.GetItem(14)
                    ?.SetUIActive(!0), this.SetTextureShowUntilLoaded(e.SmallIcon, this.GetTexture(15))), i
                .Level);
        0 < s ? (this.GetItem(16)
            .SetUIActive(!0), this.ToyLevelItem.Refresh(s)) : this.ToyLevelItem.SetActive(!1)
    }
    GetRewardPopTransform() {
        return this.GetRootActor()
            .GetTransform()
    }
    async PlayShowAnim() {
        await this.RefreshItem(), this.GetItem(8)
            .SetUIActive(!0), this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!1, !
                0), this.UiLevelSequence.PlaySequence("Start", !1, ModelManager_1.ModelManager
                .FloroRanchGamePlayModel.GetTimeDilation())
    }
    async PlayHideAnim() {
        this.GetItem(8)
            .SetUIActive(!1), await Promise.resolve()
    }
    async PlayNormalAnim() {
        this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!1, !0), this
            .UiLevelSequence.PlaySequence("Act", !1, ModelManager_1.ModelManager.FloroRanchGamePlayModel
                .GetTimeDilation()), await ModelManager_1.ModelManager.FloroRanchGamePlayModel
            .FloroRanchTimerSystem.Wait(FloroRanchDefine_1.FLORO_RANCH_TOY_SKILL_ANIM_WAIT_TIME)
    }
    async PlayToyLevelUpAnim() {
        this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!1, !0);
        var e, i = this.Entity.CheckGetComponent(3)
            .Level;
        0 < i ? (this.GetItem(16)
            .SetUIActive(!0), this.ToyLevelItem.Refresh(i), i = ModelManager_1.ModelManager
            .FloroRanchGamePlayModel.GetTimeDilation(), e = FloroRanchDefine_1.floroRanchSpeedTimeMap[i]
            ?.ToyLevelUpPlayRate ?? FloroRanchDefine_1.FLORO_RANCH_TOY_LEVELUP_PLAY_RATE_MAX, this
            .UiLevelSequence.PlaySequence("LevelUp", !1, e), await ModelManager_1.ModelManager
            .FloroRanchGamePlayModel.FloroRanchTimerSystem.Wait(FloroRanchDefine_1
                .FLORO_RANCH_TOY_SKILL_ANIM_WAIT_TIME * i / e)) : this.ToyLevelItem.SetActive(!1)
    }
    SetSelectState(e) {
        this.GetExtendToggle(0)
            .SetToggleState(e ? 1 : 0)
    }
    BindClickCallback(e) {
        this.Zqe = e
    }
}
exports.FloroRanchUiToyItem = FloroRanchUiToyItem;
//# sourceMappingURL=FloroRanchUiToyItem.js.map
