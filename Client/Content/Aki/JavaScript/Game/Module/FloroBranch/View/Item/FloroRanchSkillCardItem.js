"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchSkillCardItem = void 0;
const UE = require("ue"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FloroRanchSkillCardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Bmo = void 0, this.CanSelect = !1, this.OnToggleCallBack = void 0, this.OnCanExecuteChangeFunc = void 0, this.gke = () => (this.GetItem(10)?.SetUIActive(!1), this.CanSelect && this.Bmo.IsUnLock ? !this.OnCanExecuteChangeFunc || this.OnCanExecuteChangeFunc(this.Bmo.Id) : !1), this.kqe = () => {
            this.GetItem(10)?.SetUIActive(!1), this.OnToggleCallBack && this.OnToggleCallBack(this.Bmo.Id)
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
        var e = this.GetExtendToggle(9),
            e = (e.CanExecuteChange.Bind(this.gke), e.bToggleOnSelect = this.CanSelect, {
                UiText: this.GetText(5),
                ViewType: 0,
                ReportType: 8,
                Style: 2
            });
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    OnBeforeDestroy() {
        ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(5))
    }
    Refresh(e, t, i) {
        this.Bmo = e, this.SetTextureByPath(e.Icon, this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), e.Desc), this.GetText(5).bBestFit = !1, this.GetSprite(3).useChangeColor = e.IsActiveSkill;
        var r = e.IsActiveSkill ? "FloroRanchActiveSkill" : "FloroRanchPassiveSkill",
            r = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), r), !e.IsUnLock),
            r = (this.GetItem(6).SetUIActive(r), r && (r = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(e.ConditionId), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), r)), LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSkillId)),
            r = (this.GetItem(8).SetUIActive(r === e.Id), LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSkillRedDot) ?? new Set);
        this.GetItem(10)?.SetUIActive(e.IsUnLock && !r.has(e.Id))
    }
    GetKey(e, t) {
        return e.Id
    }
    SetToggleState(e) {
        e = e ? 1 : 0;
        this.GetExtendToggle(9).SetToggleState(e)
    }
    OnSelected(e) {
        this.SetToggleState(!0)
    }
    OnDeselected(e) {
        this.SetToggleState(!1)
    }
}
exports.FloroRanchSkillCardItem = FloroRanchSkillCardItem;
//# sourceMappingURL=FloroRanchSkillCardItem.js.map