"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorQuestItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class SpringManorQuestItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.FRe = 0, this.ToggleClickCallback = void 0, this.OZt = () => {
            this.ToggleClickCallback?.(this.GridIndex, this.FRe), this.RefreshRedDot()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.OZt]
        ]
    }
    Refresh(t, e, i) {
        this.UpdateItem(t)
    }
    RefreshWithoutData() {
        this.UpdateItem(this.FRe)
    }
    RefreshRedPoint(t) {
        this.GetItem(1)
            ?.SetUIActive(t)
    }
    UpdateItem(t) {
        this.FRe = t, this.UpdateTrackIconActive();
        t = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.FRe);
        t ? (this.Sno(), this.yno(t), this.lct(t), this.Ino(this.FRe), this.RefreshRedDot()) : this.wke()
    }
    RefreshRedDot() {
        var t, e = this.GetItem(1);
        ModelManager_1.ModelManager.SpringManorModel.IsSubQuest(this.FRe) ? (t = ModelManager_1.ModelManager
                .SpringManorModel?.ActivityData.HasSubQuestRedDot(this.FRe), e?.SetUIActive(t ?? !1)) : e
            ?.SetUIActive(!1)
    }
    wke() {
        var t = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(this.FRe);
        this.GetSprite(2)
            ?.SetUIActive(!0), this.GetItem(7)
            ?.SetUIActive(!1), this.GetText(5)
            ?.ShowTextNew(t.TidName), this.GetText(6)
            ?.SetUIActive(!1)
    }
    Sno() {
        var t = ModelManager_1.ModelManager.QuestNewModel.GetQuestLockIconPath(this.FRe),
            e = this.GetSprite(2);
        StringUtils_1.StringUtils.IsEmpty(t) || ModelManager_1.ModelManager.SpringManorModel
            .IsCurrentTrackQuest(this.FRe) ? e.SetUIActive(!1) : (this.SetSpriteByPath(t, e, !0), e.SetUIActive(
                !0))
    }
    yno(t) {
        this.SetSpriteByPath(ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestTypeMark(t.QuestMarkId), this
            .GetSprite(4), !1)
    }
    UpdateTrackIconActive() {
        this.GetSprite(4)
            .SetUIActive(ModelManager_1.ModelManager.SpringManorModel.IsCurrentTrackQuest(this.FRe))
    }
    lct(t) {
        this.GetText(5)
            .SetText(t.Name)
    }
    Ino(t) {
        var e = ModelManager_1.ModelManager.SpringManorModel,
            i = e.IsSubQuest(t),
            s = e.IsCurrentTrackQuest(t),
            r = this.GetText(6);
        i && !s ? r.SetUIActive(!1) : (i = e.GetQuestTrackDistanceText(t), r.SetUIActive(void 0 !== i),
            void 0 !== i && r.SetText(i))
    }
    OnDeselected(t) {
        this.SetToggleSelect(!1, !1)
    }
    SetToggleSelect(t, e) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(t ? 1 : 0, e)
    }
}
exports.SpringManorQuestItem = SpringManorQuestItem;
//# sourceMappingURL=SpringManorQuestItem.js.map
