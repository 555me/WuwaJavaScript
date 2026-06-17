"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueRoleDynamicContainer = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    EditFormationDefine_1 = require("../../EditFormation/EditFormationDefine"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    WeeklyRogueRoleGridItem_1 = require("./WeeklyRogueRoleGridItem");
class WeeklyRogueRoleDynamicContainer extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.RefreshRole = void 0, this.tFe = void 0, this.Pe = void 0, this.m0o = [], this
            .zGu = () => {
                var e = new WeeklyRogueRoleGridItem_1.WeeklyRogueRoleGridItem;
                return e.BindOnExtendToggleStateChanged(this.ToggleFunction), e.BindOnCanExecuteChange(this
                    .CanExecuteChangeFunction), e
            }, this.ToggleFunction = e => {
                var i = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap,
                    t = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet,
                    r = e.Data;
                if (0 === e.State) {
                    for (const s of i)
                        if (s[1] === r) {
                            i.delete(s[0]), t.delete(r.GetDataId());
                            break
                        }
                } else if (1 === e.State)
                    for (let e = 1; e <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++)
                        if (!i.has(e)) {
                            i.set(e, r), t.add(r.GetDataId());
                            break
                        } this.tFe?.RefreshWithoutDataSync(), this.RefreshRole?.(r)
            }, this.CanExecuteChangeFunction = (e, i, t) => {
                return !(e.IsTrialRole() || 0 === t && ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap
                    .size >= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM && (ControllerHolder_1
                        .ControllerHolder.ScrollingTipsController.ShowTipsById("EditBattleTeamRoleFull"), 1)
                    )
            }
    }
    async Init(e) {
        await super.CreateByActorAsync(e.GetOwner(), void 0, !0)
    }
    ClearItem() {}
    GetUsingItem(e) {
        return (e.IsTitleType ? this.GetItem(2) : this.GetGridLayout(0))
            .GetOwner()
    }
    Update(e, i) {
        (this.Pe = e)
        .IsTitleType ? this.mGe(this.Pe) : this.HLu(this.Pe)
    }
    InitData(e) {
        this.Pe = e
    }
    Refresh() {
        this.Pe.IsTitleType ? this.mGe(this.Pe) : this.tFe?.RefreshWithoutDataSync()
    }
    RefreshRoleByRoleId(i) {
        var e, t, r, s;
        !this.Pe.IsTitleType && this.tFe && (e = this.Pe.DataList?.find(e => e.GetDataId() === i)) && (t = this
            .tFe.GetLayoutItemByKey(i)) && (r = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet
            .has(i), s = this.Pe.DataList.indexOf(e), t.Refresh(e, r, s))
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIGridLayout],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetItem(2)
            .SetUIActive(!1), this.GetGridLayout(0)
            .RootUIComp.SetUIActive(!1)
    }
    mGe(e) {
        this.GetGridLayout(0)
            .RootUIComp.SetUIActive(!1);
        e = e.TitleInfo;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.TitleId), this.GetItem(4)
            .SetUIActive(e.IsUp), e.IsUp && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5),
                "WeRougeFormationIntegralMultiplier", e.ScoreRate), this.GetItem(6)
            .SetUIActive(e.IsEmpty), this.GetItem(2)
            .SetUIActive(!0)
    }
    HLu(e) {
        this.GetItem(2)
            .SetUIActive(!1), this.tFe || (this.tFe = new GenericLayout_1.GenericLayout(this.GetGridLayout(0),
                this.zGu));
        const r = e.DataList;
        var e = () => {
                var e = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
                for (const i of e.values()) this.m0o.indexOf(i) !== r.indexOf(i) && (ModelManager_1.ModelManager
                    .RoleSelectModel.SelectedRoleSet.delete(i.GetDataId()), this.tFe.GetLayoutItemByKey(i
                        .GetDataId())
                    ?.OnDeselected(!1));
                for (const t of e.values()) ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.add(t
                        .GetDataId()), this.tFe.GetLayoutItemByKey(t.GetDataId())
                    ?.OnForceSelected(!0);
                this.m0o = r
            },
            i = 0 < r.length;
        this.tFe.GetRootUiItem()
            .SetUIActive(i), i && this.tFe.RefreshByData(r, e, !0)
    }
}
exports.WeeklyRogueRoleDynamicContainer = WeeklyRogueRoleDynamicContainer;
//# sourceMappingURL=WeeklyRogueRoleDynamicContainer.js.map
