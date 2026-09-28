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
        this.fsM = new Map;
        this.CsM = new Map;
        this.kFS = new Stack_1.Stack;
        this.GFS = new Stack_1.Stack;
        this.psM = new Map;
        this.OnItemClick = void 0;
        this.vsM = void 0;
        this.ysM = void 0;
        this.MTM = new Map;
        this.SsM = t =>
        {
            this.MsM(t);
            var a = t.MyItemData;
            void 0 !== a && this.OnItemClick?.(t.GetRootItem(), a)
        };
        this.EsM = t =>
        {
            this.IsM(t);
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
                for (const i of t) a.push(i.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? this.TsM(i) : this.wsM(i));
            else
                for (const e of t.MyInfoList) a.push(this.RsM(e));
            await Promise.all(a)
        }
    }
    AU()
    {
        this.ClearItemSelected();
        for (const t of this.fsM.values()) t.ResetOnInit();
        this.kFS.Push(t);
        this.fsM.clear();
        for (const a of this.CsM.values()) a.ResetOnInit();
        this.GFS.Push(a);
        this.CsM.clear();
        this.psM.clear()
    }
    async RsM(t)
    {
        var a = t.Cev.v9n;
        a = DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateId(a);
        return DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateType(a) === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? this.TsM(t) : this.wsM(t)
    }
    async TsM(t)
    {
        var a;
        i = await this.XFS();
        void 0 !== i && (a = t instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData ? t.MyUid : t.Cev._z0; this.fsM.set(a, i); i.OnClickItem = this.SsM, i.RefreshOnShow(t))
    }
    async XFS()
    {
        var t, a;
        return this.kFS.Empty ? (t = this.GetItem(2); a = this.GetItem(3), void 0 !== t && void 0 !== a ? (t = LguiUtil_1.LguiUtil.CopyItem(t, a), await (a = new DangoBrawlBattleBackpack_1.DangoBrawlBattleBackpack).CreateThenShowByActorAsync(t.GetOwner()), a) : void 0) : this.kFS.Pop()
    }
    async wsM(t)
    {
        var a = await this.zFS();
        void 0 !== a && (t = t instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData ? t : new DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData(new DangoBrawlServerData_1.DangoBrawlBackPackItemServerData(t)); this.LsM(t.MyUid, t.MyConfigId, a), a.RefreshOnShow(t))
    }
    async zFS()
    {
        var t, a;
        return this.GFS.Empty ? (t = this.GetItem(1); a = this.GetItem(4), void 0 !== t && void 0 !== a ? ((t = LguiUtil_1.LguiUtil.CopyItem(t, a)).SetUIActive(!0), await (a = new DangoBrawlBattleBackpackItem_1.DangoBrawlBattleBackpackItem).CreateThenShowByActorAsync(t.GetOwner()), a) : void 0) : this.GFS.Pop()
    }
    LsM(t, a, i)
    {
        this.CsM.set(t, i);
        let e = this.psM.get(a);
        e || (e = []; this.psM.set(a, e)), e.push(i);
        i.OnClickItem = this.EsM
    }
    ShowItemDamageText(t, a, i, e, r, s)
    {
        let o = void 0;
        var n = this.CsM.get(t);
        n ? o = n.GetCenterItem() : (n = this.fsM.get(t)) && (o = n.GetCenterItem()), void 0 !== o && ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.ShowUiDamageText(a, o, i, e, r, s)
    }
    RegisterTimerHandle()
    {
        for (const t of this.CsM.values()) t.RegisterFightingTickCallback()
    }
    UnRegisterTimerHandle()
    {
        for (const t of this.CsM.values()) t.UnregisterFightingTickCallback();
        for (const a of this.GFS) a.UnregisterFightingTickCallback()
    }
    CaptureCdSnapshots()
    {
        this.MTM.clear();
        for (var [t, a] of this.CsM)
        {
            a = a.TryGetCdSnapshot();
            void 0 !== a && this.MTM.set(t, a)
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[CaptureCdSnapshots]", ["count";
this.MTM.size])
    }
    RestoreCdSnapshots()
    {
        if (0 !== this.MTM.size)
        {
            for (var [t, a] of this.MTM) this.CsM.get(t)?.ApplyCdSnapshot(a);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[RestoreCdSnapshots]", ["count";
this.MTM.size])
        }
    }
    ClearCdSnapshots()
    {
        this.MTM.clear()
    }
    OnItemCdUpdate(t, a)
    {
        t = this.CsM.get(t);
        return !!t && (t.RefreshOnCDChange(a), !0)
    }
    OnWeaponStop(t, a)
    {
        t = this.CsM.get(t);
        return !!t && (t.OnWeaponStop(a), !0)
    }
    OnItemEffectShow(t)
    {
        var a = this.CsM.get(t.ItemUId);
        return (a || !!(a = this.fsM.get(t.ItemUId))) && (a.OnItemEffectShow(t), !0)
    }
    ClearItemSelected()
    {
        this.vsM?.SetSelected(!1);
        this.ysM?.SetSelected(!1);
        this.vsM = void 0;
        this.ysM = void 0
    }
    MsM(t)
    {
        this.vsM !== t && (this.ClearItemSelected(), (this.vsM = t).SetSelected(!0))
    }
    IsM(t)
    {
        this.ysM !== t && (this.ClearItemSelected(), (this.ysM = t).SetSelected(!0))
    }
}
exports.DangoBrawlBattleBackpackPanel = DangoBrawlBattleBackpackPanel;
//# sourceMappingURL=DangoBrawlBattleBackpackPanel.js.map
