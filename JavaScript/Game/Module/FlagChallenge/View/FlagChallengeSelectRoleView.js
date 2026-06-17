"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeSelectRoleView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    FilterSortEntrance_1 = require("../../Common/FilterSort/FilterSortEntrance"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    EditFormationDefine_1 = require("../../EditFormation/EditFormationDefine"),
    RoleUtils_1 = require("../../RoleUi/RoleUtils"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    FlagChallengeFormationRoleItem_1 = require("./FlagChallengeFormationRoleItem"),
    FlagChallengeRoleCategoryItem_1 = require("./FlagChallengeRoleCategoryItem"),
    FlagChallengeStrongholdPanel_1 = require("./FlagChallengeStrongholdPanel");
class FlagChallengeSelectRoleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.LOe = 0, this.yq = 0, this.ThC = 0, this.zJa =
            void 0, this.RhC = void 0, this.adi = void 0, this.$aC = void 0, this.m0o = [], this.tFe = void 0,
            this.Hlo = (e, t) => {
                var i, r = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap,
                    o = new Array;
                for (let e = 1; e <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++) !r.has(e) || (i = r
                        .get(e))
                    .IsTrialRole() || o.push(i);
                for (const a of e) o.includes(a) || o.push(a);
                this.Esi(o)
            }, this.LhC = () => {
                return new FlagChallengeRoleCategoryItem_1.FlagChallengeRoleCategoryItem
            }, this.lPe = () => {
                this.CloseMe()
            }, this._ti = () => {
                var e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetFormationHelpId();
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
            }, this.tWt = () => {
                const e = this.rCp();
                if (0 === e.length) ControllerHolder_1.ControllerHolder.ScrollingTipsController
                    .ShowTipsByTextId("AtLeastOnePlayer");
                else {
                    const i = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(this.yq);
                    var t;
                    e.length < EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM ? ((t = new ConfirmBoxDefine_1
                                .ConfirmBoxDataNew(452))
                            .FunctionMap.set(2, () => {
                                ControllerHolder_1.ControllerHolder.FlagChallengeController
                                    .RequestChallenge(i.InstId, this.ThC, e)
                            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) :
                        ControllerHolder_1.ControllerHolder.FlagChallengeController.RequestChallenge(i.InstId,
                            this.ThC, e)
                }
            }, this.AYm = () => {
                var e = [...this.BmC(), ...ModelManager_1.ModelManager.RoleModel.GetRoleIdList()];
                const t = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet;
                e = e.filter(e => !t.has(e)), e = [...this.rCp(), ...e];
                ControllerHolder_1.ControllerHolder.RoleController.OpenRoleMainViewByParam({
                    AgentType: 0,
                    RoleIdList: e,
                    TeamPositionType: 2
                })
            }, this.nJf = (e, t) => {
                return 0 !== t || (ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.size >=
                    EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM ? (ControllerHolder_1.ControllerHolder
                        .ScrollingTipsController.ShowTipsById("EditBattleTeamRoleFull"), !1) : !RoleUtils_1
                    .RoleUtils.HasSameRole(e, [...ModelManager_1.ModelManager.RoleSelectModel
                        .SelectedRoleSet
                    ]) || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                        "EditBattleTeamSameRole"), !1))
            }, this.b5t = (t, e) => {
                var i = ModelManager_1.ModelManager.RoleSelectModel;
                if (1 === e) {
                    i.SelectedRoleSet.add(t);
                    for (let e = 1; e <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++)
                        if (!i.RoleIndexMap.has(e)) {
                            var r = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t);
                            i.RoleIndexMap.set(e, r);
                            break
                        }
                } else {
                    i.SelectedRoleSet.delete(t);
                    for (var [o, a] of i.RoleIndexMap)
                        if (a.GetDataId() === t) {
                            i.RoleIndexMap.delete(o);
                            break
                        }
                }
                this.bhC()
            }, this.whC = () => {
                var e = new FlagChallengeFormationRoleItem_1.FlagChallengeFormationRoleItem;
                return e.SetClickCallback(this.VvC), e
            }, this.VvC = e => {
                ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.has(e) && (this.b5t(e, 0),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnFlagChallengeRoleSelectCategoryUpdate, e))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIArtText],
            [12, UE.UIHorizontalLayout],
            [13, UE.UIItem],
            [14, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.tWt],
            [6, this.AYm]
        ]
    }
    async OnBeforeStartAsync() {
        this.JaC(), this.$aC = new FlagChallengeStrongholdPanel_1.FlagChallengeStrongholdPanel(this.LOe, this
            .ThC), await this.$aC.CreateThenShowByActorAsync(this.GetItem(9)
            .GetOwner())
    }
    OnStart() {
        this.zJa = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.zJa.SetCloseCallBack(this
        .lPe);
        ConfigManager_1.ConfigManager.FlagChallengeConfig.GetFormationHelpId() ? (this.zJa.SetHelpBtnActive(!0),
                this.zJa.SetHelpCallBack(this._ti)) : this.zJa.SetHelpBtnActive(!1), this.tFe =
            new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(12), this.whC), this.bhC();
        var e = this.GetScrollViewWithScrollbar(1),
            t = this.GetItem(3)
            .GetOwner(),
            e = (this.RhC = new GenericScrollViewNew_1.GenericScrollViewNew(e, this.LhC, t), this.Esi(this.m0o),
                this.GetItem(4)),
            t = (this.adi = new FilterSortEntrance_1.FilterSortEntrance(e, this.Hlo), this.adi.UpdateData(5,
                this.m0o), ModelManager_1.ModelManager.FlagChallengeModel.GetFixedLevel(this.LOe)),
            e = (this.GetArtText(11)
                .SetText(t.toString()), ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(this
                    .yq)),
            t = (this.GetText(7)
                .ShowTextNew(e.Name), ConfigManager_1.ConfigManager.FlagChallengeConfig.GetStrongholdConfig(this
                    .ThC));
        this.GetText(8)
            .ShowTextNew(t.Name), this.GetText(10)
            .ShowTextNew(t.MonsterDesc);
        var e = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LOe)
            .GetStrongholdData(this.ThC),
            i = ModelManager_1.ModelManager.FlagChallengeModel.GetTotalLevel(this.LOe);
        this.GetItem(14)
            .SetUIActive(!e.IsPass && i < t.RecommendLevel)
    }
    OnBeforeDestroy() {
        var e = this.rCp();
        ModelManager_1.ModelManager.FlagChallengeModel.SaveFormationInfo(this.LOe, new Set(e)), ModelManager_1
            .ModelManager.RoleSelectModel.ClearData()
    }
    JaC() {
        var e = this.OpenParam;
        this.LOe = e.ActivityId, this.yq = e.LevelId, this.ThC = e.StrongholdId, this.m0o = ModelManager_1
            .ModelManager.RoleModel.GetRoleDataList(), this.m0o.sort((e, t) => t.GetRoleConfig()
                .Priority - e.GetRoleConfig()
                .Priority);
        const i = this.PhC(),
            r = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LOe)
            .GetFormationInfo();
        r.forEach(t => {
            var e = this.m0o.find(e => e.GetRoleId() === t);
            i.find(e => e.GetRoleId() === t) ? ModelManager_1.ModelManager.RoleModel.IsRoleOwned(t) || r
                .delete(t) : e || r.delete(t)
        }), ModelManager_1.ModelManager.RoleSelectModel.ClearData();
        let t = 1;
        r.forEach(e => {
            ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.add(e), ModelManager_1
                .ModelManager.RoleSelectModel.RoleIndexMap.set(t, ModelManager_1.ModelManager.RoleModel
                    .GetRoleDataById(e)), t++
        })
    }
    Esi(e) {
        var t = [];
        const i = this.PhC();
        0 < i.length && ((r = new FlagChallengeRoleCategoryItem_1.FlagChallengeRoleCategoryItemData)
            .CategoryType = 1, r.TitleKey = "Morale_32_Role_TempRole_Title", r.RoleList = i, r
            .CanSelectRole = this.nJf, r.OnSelectRole = this.b5t, t.push(r));
        var r = new FlagChallengeRoleCategoryItem_1.FlagChallengeRoleCategoryItemData;
        r.CategoryType = 0, r.TitleKey = "Morale_32_Role_MyRole_Title", r.RoleList = e, r.CanSelectRole = this
            .nJf, r.OnSelectRole = this.b5t, t.push(r), this.RhC.RefreshByData(t, () => {
                var e = 0 < i.length ? 1 : 0,
                    e = this.RhC.GetItemByKey(e);
                e && this.RhC.ScrollTo(e)
            })
    }
    PhC() {
        const t = [];
        var e = this.BmC();
        return e && e.forEach(e => {
            e = ConfigManager_1.ConfigManager.RoleConfig?.GetTrialRoleConfigByGroupId(e), e =
                ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e.Id);
            e && t.push(e)
        }), t
    }
    BmC() {
        var e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(this.yq)
            .InstId,
            e = ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(e);
        return (e = e && ConfigManager_1.ConfigManager.EditBattleTeamConfig?.GetFightFormationConfig(e
            .FightFormationId)) ? e.TrialRole : []
    }
    bhC() {
        var t = ModelManager_1.ModelManager.RoleSelectModel,
            i = [];
        for (let e = 1; e <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++) {
            var r = t.RoleIndexMap.get(e),
                r = {
                    Index: e,
                    RoleData: r
                };
            i.push(r)
        }
        this.tFe.RefreshByData(i)
    }
    rCp() {
        var t = [];
        for (let e = 1; e <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++) {
            var i = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap.get(e);
            i && t.push(i.GetDataId())
        }
        return t
    }
}
exports.FlagChallengeSelectRoleView = FlagChallengeSelectRoleView;
//# sourceMappingURL=FlagChallengeSelectRoleView.js.map
