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
        this.OMM = new Map;
        this.qMM = new Map;
        this.lJS = new Stack_1.Stack;
        this._JS = new Stack_1.Stack;
        this.FMM = new Map;
        this.OnItemClick = void 0;
        this.NMM = void 0;
        this.VMM = void 0;
        this.a6M = new Map;
        this.KNy = t =>
        {
            this.HMM(t);
            var a = t.MyItemData;
            void 0 !== a && this.OnItemClick?.(t.GetRootItem(), a)
        };
        this.jMM = t =>
        {
            this.$MM(t);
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
                for (const i of t) a.push(i.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? this.WMM(i) : this.KMM(i));
            else
                for (const e of t.MyInfoList) a.push(this.QMM(e));
            await Promise.all(a)
        }
    }
    AU()
    {
        this.ClearItemSelected();
        for (const t of this.OMM.values()) t.ResetOnInit();
        this.lJS.Push(t);
        this.OMM.clear();
        for (const a of this.qMM.values()) a.ResetOnInit();
        this._JS.Push(a);
        this.qMM.clear();
        this.FMM.clear()
    }
    async QMM(t)
    {
        var a = t.Cev.v9n;
        a = DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateId(a);
        return DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateType(a) === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? this.WMM(t) : this.KMM(t)
    }
    async WMM(t)
    {
        var a;
        i = await this.MJS();
        void 0 !== i && (a = t instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData ? t.MyUid : t.Cev._z0; this.OMM.set(a, i); i.OnClickItem = this.KNy, i.RefreshOnShow(t))
    }
    async MJS()
    {
        var t, a;
        return this.lJS.Empty ? (t = this.GetItem(2); a = this.GetItem(3), void 0 !== t && void 0 !== a ? (t = LguiUtil_1.LguiUtil.CopyItem(t, a), await (a = new DangoBrawlBattleBackpack_1.DangoBrawlBattleBackpack).CreateThenShowByActorAsync(t.GetOwner()), a) : void 0) : this.lJS.Pop()
    }
    async KMM(t)
    {
        var a = await this.IJS();
        void 0 !== a && (t = t instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData ? t : new DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData(new DangoBrawlServerData_1.DangoBrawlBackPackItemServerData(t)); this.XMM(t.MyUid, t.MyConfigId, a), a.RefreshOnShow(t))
    }
    async IJS()
    {
        var t, a;
        return this._JS.Empty ? (t = this.GetItem(1); a = this.GetItem(4), void 0 !== t && void 0 !== a ? ((t = LguiUtil_1.LguiUtil.CopyItem(t, a)).SetUIActive(!0), await (a = new DangoBrawlBattleBackpackItem_1.DangoBrawlBattleBackpackItem).CreateThenShowByActorAsync(t.GetOwner()), a) : void 0) : this._JS.Pop()
    }
    XMM(t, a, i)
    {
        this.qMM.set(t, i);
        let e = this.FMM.get(a);
        e || (e = []; this.FMM.set(a, e)), e.push(i);
        i.OnClickItem = this.jMM
    }
    ShowItemDamageText(t, a, i, e, r, s)
    {
        let o = void 0;
        var n = this.qMM.get(t);
        n ? o = n.GetCenterItem() : (n = this.OMM.get(t)) && (o = n.GetCenterItem()), void 0 !== o && ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.ShowUiDamageText(a, o, i, e, r, s)
    }
    RegisterTimerHandle()
    {
        for (const t of this.qMM.values()) t.RegisterFightingTickCallback()
    }
    UnRegisterTimerHandle()
    {
        for (const t of this.qMM.values()) t.UnregisterFightingTickCallback();
        for (const a of this._JS) a.UnregisterFightingTickCallback()
    }
    CaptureCdSnapshots()
    {
        this.a6M.clear();
        for (var [t, a] of this.qMM)
        {
            a = a.TryGetCdSnapshot();
            void 0 !== a && this.a6M.set(t, a)
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[CaptureCdSnapshots]", ["count";
this.a6M.size])
    }
    RestoreCdSnapshots()
    {
        if (0 !== this.a6M.size)
        {
            for (var [t, a] of this.a6M) this.qMM.get(t)?.ApplyCdSnapshot(a);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[RestoreCdSnapshots]", ["count";
this.a6M.size])
        }
    }
    ClearCdSnapshots()
    {
        this.a6M.clear()
    }
    OnItemCdUpdate(t, a)
    {
        t = this.qMM.get(t);
        return !!t && (t.RefreshOnCDChange(a), !0)
    }
    OnWeaponStop(t, a)
    {
        t = this.qMM.get(t);
        return !!t && (t.OnWeaponStop(a), !0)
    }
    OnItemEffectShow(t)
    {
        var a = this.qMM.get(t.ItemUId);
        return (a || !!(a = this.OMM.get(t.ItemUId))) && (a.OnItemEffectShow(t), !0)
    }
    ClearItemSelected()
    {
        this.NMM?.SetSelected(!1);
        this.VMM?.SetSelected(!1);
        this.NMM = void 0;
        this.VMM = void 0
    }
    HMM(t)
    {
        this.NMM !== t && (this.ClearItemSelected(), (this.NMM = t).SetSelected(!0))
    }
    $MM(t)
    {
        this.VMM !== t && (this.ClearItemSelected(), (this.VMM = t).SetSelected(!0))
    }
}
exports.DangoBrawlBattleBackpackPanel = DangoBrawlBattleBackpackPanel;
//# sourceMappingURL=DangoBrawlBattleBackpackPanel.js.map
