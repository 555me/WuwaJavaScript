"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleBackpackPanel = void 0;
const UE = require("ue");
Stack_1 = require("../../../../../Core/Container/Stack");
Log_1 = require("../../../../../Core/Common/Log");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
DangoBrawlDefine_1 = require("../../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
DangoBrawlServerData_1 = require("../../../Activity/ActivityContent/DangoBrawl/DangoBrawlServerData");
DangoBrawlBackpackItemData_1 = require("../../../Activity/ActivityContent/DangoBrawl/Datas/DangoBrawlBackpackItemData");
DangoBrawlUtil_1 = require("../../../Activity/ActivityContent/DangoBrawl/Util/DangoBrawlUtil");
LguiUtil_1 = require("../../../Util/LguiUtil");
DangoBrawlBattleBackpack_1 = require("./DangoBrawlBattleBackpack");
DangoBrawlBattleBackpackItem_1 = require("./DangoBrawlBattleBackpackItem");
class DangoBrawlBattleBackpackPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.V2M = new Map;
        this.H2M = new Map;
        this.ccM = new Stack_1.Stack;
        this.dcM = new Stack_1.Stack;
        this.j2M = new Map;
        this.OnItemClick = void 0;
        this.$2M = void 0;
        this.W2M = void 0;
        this.ahE = new Map;
        this.KNy = t =>
        {
            this.K2M(t);
            var a = t.MyItemData;
            void 0 !== a && this.OnItemClick?.(t.GetRootItem(), a)
        };
        this.Q2M = t =>
        {
            this.X2M(t);
            var a = t.MyItemData;
            void 0 !== a && this.OnItemClick?.(t.GetRootItem(), a)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]]
    }
    OnStart()
    {
        this.GetItem(1)?.SetUIActive(!1);
        this.GetItem(2)?.SetUIActive(!1)
    }
    async RefreshOnShow(t)
    {
        if (this.AU(), void 0 !== t)
        {
            var a = [];
            if (Array.isArray(t))
                for (const i of t) a.push(i.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? this.Y2M(i) : this.z2M(i));
            else
                for (const e of t.MyInfoList) a.push(this.J2M(e));
            await Promise.all(a)
        }
    }
    AU()
    {
        this.ClearItemSelected();
        for (const t of this.V2M.values()) t.ResetOnInit();
        this.ccM.Push(t);
        this.V2M.clear();
        for (const a of this.H2M.values()) a.ResetOnInit();
        this.dcM.Push(a);
        this.H2M.clear();
        this.j2M.clear()
    }
    async J2M(t)
    {
        var a = t.Cev.v9n;
        a = DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateId(a);
        return DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateType(a) === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? this.Y2M(t) : this.z2M(t)
    }
    async Y2M(t)
    {
        var a;
        i = await this.TcM();
        void 0 !== i && (a = t instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData ? t.MyUid : t.Cev._z0; this.V2M.set(a, i); i.OnClickItem = this.KNy, i.RefreshOnShow(t))
    }
    async TcM()
    {
        var t, a;
        return this.ccM.Empty ? (t = this.GetItem(2); a = this.GetItem(3), void 0 !== t && void 0 !== a ? (t = LguiUtil_1.LguiUtil.CopyItem(t, a), await (a = new DangoBrawlBattleBackpack_1.DangoBrawlBattleBackpack).CreateThenShowByActorAsync(t.GetOwner()), a) : void 0) : this.ccM.Pop()
    }
    async z2M(t)
    {
        var a = await this.wcM();
        void 0 !== a && (t = t instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData ? t : new DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData(new DangoBrawlServerData_1.DangoBrawlBackPackItemServerData(t)); this.Z2M(t.MyUid, t.MyConfigId, a), a.RefreshOnShow(t))
    }
    async wcM()
    {
        var t, a;
        return this.dcM.Empty ? (t = this.GetItem(1); a = this.GetItem(4), void 0 !== t && void 0 !== a ? ((t = LguiUtil_1.LguiUtil.CopyItem(t, a)).SetUIActive(!0), await (a = new DangoBrawlBattleBackpackItem_1.DangoBrawlBattleBackpackItem).CreateThenShowByActorAsync(t.GetOwner()), a) : void 0) : this.dcM.Pop()
    }
    Z2M(t, a, i)
    {
        this.H2M.set(t, i);
        let e = this.j2M.get(a);
        e || (e = []; this.j2M.set(a, e)), e.push(i);
        i.OnClickItem = this.Q2M
    }
    ShowItemDamageText(t, a, i, e, r, s)
    {
        let o = void 0;
        var n = this.H2M.get(t);
        n ? o = n.GetCenterItem() : (n = this.V2M.get(t)) && (o = n.GetCenterItem()), void 0 !== o && ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.ShowUiDamageText(a, o, i, e, r, s)
    }
    RegisterTimerHandle()
    {
        for (const t of this.H2M.values()) t.RegisterFightingTickCallback()
    }
    UnRegisterTimerHandle()
    {
        for (const t of this.H2M.values()) t.UnregisterFightingTickCallback();
        for (const a of this.dcM) a.UnregisterFightingTickCallback()
    }
    CaptureCdSnapshots()
    {
        this.ahE.clear();
        for (var [t, a] of this.H2M)
        {
            a = a.TryGetCdSnapshot();
            void 0 !== a && this.ahE.set(t, a)
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[CaptureCdSnapshots]", ["count";
this.ahE.size])
    }
    RestoreCdSnapshots()
    {
        if (0 !== this.ahE.size)
        {
            for (var [t, a] of this.ahE) this.H2M.get(t)?.ApplyCdSnapshot(a);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[RestoreCdSnapshots]", ["count";
this.ahE.size])
        }
    }
    ClearCdSnapshots()
    {
        this.ahE.clear()
    }
    OnItemCdUpdate(t, a)
    {
        t = this.H2M.get(t);
        return !!t && (t.RefreshOnCDChange(a), !0)
    }
    OnWeaponStop(t, a)
    {
        t = this.H2M.get(t);
        return !!t && (t.OnWeaponStop(a), !0)
    }
    OnItemEffectShow(t)
    {
        var a = this.H2M.get(t.ItemUId);
        return (a || !!(a = this.V2M.get(t.ItemUId))) && (a.OnItemEffectShow(t), !0)
    }
    ClearItemSelected()
    {
        this.$2M?.SetSelected(!1);
        this.W2M?.SetSelected(!1);
        this.$2M = void 0;
        this.W2M = void 0
    }
    K2M(t)
    {
        this.$2M !== t && (this.ClearItemSelected(), (this.$2M = t).SetSelected(!0))
    }
    X2M(t)
    {
        this.W2M !== t && (this.ClearItemSelected(), (this.W2M = t).SetSelected(!0))
    }
}
exports.DangoBrawlBattleBackpackPanel = DangoBrawlBattleBackpackPanel;
//# sourceMappingURL=DangoBrawlBattleBackpackPanel.js.map
