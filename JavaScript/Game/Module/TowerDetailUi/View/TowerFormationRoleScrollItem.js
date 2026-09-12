"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerFormationRoleScrollItem = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
FilterSortEntrance_1 = require("../../Common/FilterSort/FilterSortEntrance");
FormationDefine_1 = require("../../Formation/FormationDefine");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
TowerFormationRoleGrid_1 = require("./TowerFormationRoleGrid");
class TowerFormationRoleScrollItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.vNt = void 0;
        this.Flo = void 0;
        this.Vlo = [];
        this.RoleSelectCallBack = void 0;
        this.Gua = (e, r, i) =>
        {
            this.Vlo = this.AtS(e);
            this.Flo?.RefreshByData(this.Vlo)
        };
        this.cHe = () =>
        {
            var e = new TowerFormationRoleGrid_1.TowerFormationRoleGrid;
            return e.BindOnExtendToggleStateChanged(this.ToggleFunction), e.BindOnCanExecuteChange(this.CanExecuteChangeFunction), e
        };
        this.ToggleFunction = e =>
        {
            var r = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
            i = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet;
            t = e.Data;
            e = 1 === e.State;
            if (e)
            {
                for (let e = 0; e < FormationDefine_1.FORMATION_MAX_SLOT_COUNT; e++)
                    if (!r.has(e))
                    {
                        r.set(e, t), i.add(t.GetDataId());
                        break
                    }
            }
            else
                for (const n of r)
                    if (n[1] === t)
                    {
                        r.delete(n[0]), i.delete(t.GetDataId());
                        break
                    } var o = this.Vlo.indexOf(t);
            this.RoleSelectCallBack?.(t);
            this.Flo.GetScrollItemByIndex(o)?.Refresh(t, e, o)
        };
        this.CanExecuteChangeFunction = (e, r, i) => 0 !== i || !this.t7_() || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamRoleFull"), !1)
    }
    async Init(e)
    {
        await this.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIScrollViewWithScrollbarComponent], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.Vlo = ModelManager_1.ModelManager.RoleModel.GetRoleList();
        this.Flo = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0); this.cHe);
        this.vNt = new FilterSortEntrance_1.FilterSortEntrance(this.GetItem(1); this.Gua);
        this.vNt?.UpdateData(29; this.Vlo)
    }
    UpdateRoleListFilter()
    {
        var e = ConfigManager_1.ConfigManager.FilterConfig.GetFilterId(29);
        0 < e ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFilterDataUpdate, e) : (this.Vlo = this.AtS(this.Vlo); this.Flo?.RefreshByData(this.Vlo))
    }
    AtS(e)
    {
        var r = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
        const i = new Map;
        for (const a of r) i.set(a[1].GetDataId(), a[0]);
        var t = ModelManager_1.ModelManager.TowerModel;
        o = [];
        n = [];
        s = [];
        for (const l of e)(i.has(l.GetDataId()) ? o : t.IsRoleCostEnough(l.GetDataId()) ? n : s).push(l);
        return o.sort((e, r) => i.get(e.GetDataId()) - i.get(r.GetDataId())), [...o, ...n, ...s]
    }
    t7_()
    {
        for (let e = 0; e < FormationDefine_1.FORMATION_MAX_SLOT_COUNT; e++)
            if (!ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap.has(e)) return !1;
        return !0
    }
    RefreshRole(r)
    {
        var e = this.Vlo.findIndex(e => e.GetDataId() === r);
        e < 0 || this.Flo.GetScrollItemByIndex(e)?.Refresh(this.Vlo[e], !1, e)
    }
    GetRoleIdList()
    {
        return this.Vlo.map(e => e.GetDataId())
    }
    OnBeforeDestroy()
    {
        this.vNt = void 0;
        this.Flo = void 0
    }
}
exports.TowerFormationRoleScrollItem = TowerFormationRoleScrollItem;
//# sourceMappingURL=TowerFormationRoleScrollItem.js.map
