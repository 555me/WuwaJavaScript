"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchSkillCardItem = void 0;
const UE = require("ue"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FloroRanchSkillCardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Bmo = void 0, this.CanSelect = !1, this.ActivityDataType = 0, this
            .OnToggleCallBack = void 0, this.OnCanExecuteChangeFunc = void 0, this.gke = () => {
                this.GetItem(10)
                    ?.SetUIActive(!1);
                var t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(this.ActivityDataType);
                return !(!this.CanSelect || !t.IsSkillUnlocked(this.Bmo.Id)) && (!this.OnCanExecuteChangeFunc ||
                    this.OnCanExecuteChangeFunc(this.Bmo.Id))
            }, this.kqe = () => {
                this.GetItem(10)
                    ?.SetUIActive(!1), this.OnToggleCallBack && this.OnToggleCallBack(this.Bmo.Id)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIExtendToggle],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [9, this.kqe]
        ]
    }
    OnStart() {
        var t = this.GetExtendToggle(9),
            t = (t.CanExecuteChange.Bind(this.gke), t.bToggleOnSelect = this.CanSelect, {
                UiText: this.GetText(5),
                ViewType: 0,
                ReportType: 8,
                Style: 2
            });
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(t)
    }
    OnBeforeDestroy() {
        ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(5))
    }
    Refresh(t, i, e) {
        this.Bmo = t, this.SetTextureByPath(t.Icon, this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(2), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t.Desc), this
            .GetText(5)
            .bBestFit = !1, this.GetSprite(3)
            .useChangeColor = t.IsActiveSkill;
        var r = t.IsActiveSkill ? "FloroRanchActiveSkill" : "FloroRanchPassiveSkill",
            r = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), r), ModelManager_1.ModelManager
                .FloroRanchModel.GetActivityData(this.ActivityDataType)),
            s = !r.IsSkillUnlocked(t.Id),
            s = (this.GetItem(6)
                .SetUIActive(s), s && (s = r.GetSkillConditionText(t.Id), LguiUtil_1.LguiUtil.SetLocalTextNew(
                    this.GetText(7), s)), ModelManager_1.ModelManager.FloroRanchModel
                .GetSkillStorageKeyByActivityType(this.ActivityDataType)),
            s = LocalStorage_1.LocalStorage.GetPlayer(s, 0);
        this.GetItem(8)
            .SetUIActive(s === t.Id), this.GetItem(10)
            ?.SetUIActive(r.IsSkillHasNewLabel(t.Id))
    }
    GetKey(t, i) {
        return t.Id
    }
    SetToggleState(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(9)
            .SetToggleState(t)
    }
    OnSelected(t) {
        this.SetToggleState(!0)
    }
    OnDeselected(t) {
        this.SetToggleState(!1)
    }
}
exports.FloroRanchSkillCardItem = FloroRanchSkillCardItem;
//# sourceMappingURL=FloroRanchSkillCardItem.js.map
