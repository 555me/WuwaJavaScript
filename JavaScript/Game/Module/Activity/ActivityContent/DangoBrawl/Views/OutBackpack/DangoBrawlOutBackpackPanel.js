"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOutBackpackPanel = void 0;
const UE = require("ue");
Stack_1 = require("../../../../../../../Core/Container/Stack");
Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlOutBackpackItemData_1 = require("../../Datas/DangoBrawlOutBackpackItemData");
DangoBrawlOutBackpackBag_1 = require("./DangoBrawlOutBackpackBag");
DangoBrawlOutBackpackBagItem_1 = require("./DangoBrawlOutBackpackBagItem");
DangoBrawlOutBackpackFocusMap_1 = require("./DangoBrawlOutBackpackFocusMap");
DangoBrawlOutBackpackTouchInput_1 = require("./DangoBrawlOutBackpackTouchInput");
class DangoBrawlOutBackpackPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.mTv = [];
        this.gTv = [];
        this.kFS = new Stack_1.Stack;
        this.GFS = new Stack_1.Stack;
        this.OFS = new Map;
        this.dhM = new DangoBrawlOutBackpackFocusMap_1.DangoBrawlOutBackpackFocusMap;
        this.Giy = new Vector2D_1.Vector2D;
        this.qiy = new Vector2D_1.Vector2D;
        this.dB = 0;
        this.FFS = 0;
        this.qFS = 0;
        this.a4S = 0;
        this.h4S = DangoBrawlDefine_1.EDangoBrawlOutIconScale.None;
        this.avM = !1;
        this.Xpt = void 0;
        this.qGe = [];
        this.nPM = new DangoBrawlOutBackpackTouchInput_1.DangoBrawlOutBackpackTouchInput;
        this.OnItemClick = void 0;
        this.OnItemDeselect = void 0;
        this.l4S = t =>
        {
            void 0 !== t.MyItemData && (this.Xpt === t ? (this.ClearItemSelected(); this.OnItemDeselect?.()) : this.fhM(t))
        };
        this.mhM = () =>
        {
            var t;
            this.IsUiActiveInHierarchy() && void 0 !== (t = this.dhM.TryFindFocusItem())?.MyItemData && this.fhM(t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]]
    }
    OnStart()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangobrawlOpenItemTipsHotkeyNotify; this.mhM);
        this.GetItem(1)?.SetUIActive(!1);
        this.GetItem(2)?.SetUIActive(!1);
        var t = this.GetItem(3);
        a = this.GetItem(4);
        void 0 !== t && void 0 !== a && (this.Giy.Set(-t.Width / 2, t.Height / 2); this.qiy.Set(-a.Width / 2, a.Height / 2))
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangobrawlOpenItemTipsHotkeyNotify; this.mhM);
        this.ClearItemSelected();
        this.jFS();
        this.$FS(this.kFS);
        this.$FS(this.GFS);
        this.OFS.clear()
    }
    SetGridSize(t)
    {
        this.dB = t
    }
    GetGridSize()
    {
        return this.dB
    }
    SetIconScale(t)
    {
        this.h4S = t
    }
    SetEnableWeaponQualityFx(t)
    {
        this.avM = t
    }
    GetTotalPrice()
    {
        return this.FFS
    }
    GetTotalCost()
    {
        return this.qFS
    }
    SetMaxWeight(t)
    {
        this.a4S = t
    }
    GetMaxWeight()
    {
        return this.a4S
    }
    ClearSelection()
    {
        this.ClearItemSelected()
    }
    ClearItemSelected()
    {
        this.Xpt?.SetSelected(!1);
        this.Xpt = void 0
    }
    async RefreshByWobblePlateId(t)
    {
        await this.Refresh(this.WFS(t))
    }
    async RefreshByBagpackData(t)
    {
        await this.Refresh(this._4S(t))
    }
    async Refresh(t)
    {
        if (this.ClearItemSelected(); this.jFS(); this.GetItem(2)?.SetUIActive(!1); this.GetItem(1)?.SetUIActive(!1); this.u4S(t); this.c4S(t); this.qGe.length = 0; this.qGe.push(...t), 0 !== t.length)
        {
            var a = [];
            i = [];
            for (const r of t)(r.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item ? i : a).push(r);
            var e = [];
            for (const s of a) e.push(this.ETv(s));
            for (const n of i) e.push(this.ITv(n));
            0 < e.length && await Promise.all(e), DangoBrawlOutBackpackPanel.ChM(this.mTv), DangoBrawlOutBackpackPanel.ChM(this.gTv)
        }
    }
    static ChM(t)
    {
        let a = void 0;
        i = Number.MAX_SAFE_INTEGER;
        e = Number.MAX_SAFE_INTEGER;
        for (const n of t)
        {
            var r;
            s = n.MyItemData?.LeftTopPos;
            void 0 === s || (r = s.ColIndex; s = s.RowIndex, r > i) || r === i && s >= e || (a = n; i = r; e = s)
        }
        a?.GetRootItem()?.SetHierarchyIndex(0)
    }
    u4S(t)
    {
        this.FFS = 0;
        this.qFS = 0;
        for (const i of t)
        {
            var a;
            i.MyConfigId <= 0 || void 0 !== (a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(i.MyConfigId)) && (this.FFS += a.Price; this.qFS += a.Cost)
        }
    }
    c4S(t)
    {
        if (this.OFS.clear(); this.h4S !== DangoBrawlDefine_1.EDangoBrawlOutIconScale.None)
            for (const i of t)
            {
                var a;
                i.MyConfigId <= 0 || this.OFS.has(i.MyConfigId) || void 0 !== (a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(i.MyConfigId)) && this.OFS.set(i.MyConfigId; this.d4S(a; this.h4S))
            }
    }
    d4S(t, a)
    {
        return (a = a) === DangoBrawlDefine_1.EDangoBrawlOutIconScale.Backpack ? t.IconBackpackScale : a === DangoBrawlDefine_1.EDangoBrawlOutIconScale.Shop ? t.IconShopScale : a === DangoBrawlDefine_1.EDangoBrawlOutIconScale.Occupation ? t.IconOccupationScale : a === DangoBrawlDefine_1.EDangoBrawlOutIconScale.Role ? t.IconRoleScale : a === DangoBrawlDefine_1.EDangoBrawlOutIconScale.Battle ? t.IconBattleScale : a === DangoBrawlDefine_1.EDangoBrawlOutIconScale.RoleDetail ? t.IconRoleDetailScale : 1
    }
    YFS(t, a)
    {
        a = this.OFS.get(a) ?? 1;
        t.ApplyIconScale(a)
    }
    WFS(t)
    {
        t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetLevelConfig(t);
        if (void 0 === t?.ItemList) return [];
        var a, i, e;
        r = [];
        for (const s of t.ItemList) "dangoBrawl" !== s.Type || (a = s.DataId; i = s.Direction, a <= 0) || (i = i; a = new DangoBrawlOutBackpackItemData_1.DangoBrawlOutBackpackItemData(0, a, i); i = s.Transform.Position.Y ?? 0; e = s.Transform.Position.X ?? 0; a.LeftTopPos = new DangoBrawlInterface_1.PanelPos(i, e), r.push(a));
        return r
    }
    static CalcMaxWeightFromWobblePlateId(t)
    {
        t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetLevelConfig(t);
        if (void 0 === t?.ItemList) return 0;
        let a = 0;
        for (const e of t.ItemList)
        {
            var i = "DataId" in e ? e.DataId : 0;
            if (!("dangoBrawl" !== e.Type || i <= 0))
            {
                i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(i);
                if (void 0 !== i)
                    for (const r of i.AddAttr) void 0 !== r && 2 === r.ProId && (a += r.ProValue)
            }
        }
        return a
    }
    _4S(t)
    {
        if (void 0 === t) return [];
        var a = [];
        for (const e of t.GetItemList())
        {
            var i = new DangoBrawlOutBackpackItemData_1.DangoBrawlOutBackpackItemData(e.MyUid, e.MyConfigId, e.MyRotation);
            i.LeftTopPos = e.MyLeftTopPos, a.push(i)
        }
        return a
    }
    async ETv(t)
    {
        var a = await this.XFS();
        void 0 !== a && (a.BindExData(t; this.dB; this.Giy), a.BindTouchInput(this.nPM); a.OnClickItem = this.l4S; this.YFS(a, t.MyConfigId); this.mTv.push(a); this.dhM.Bind(a); a.SetItemActive(!0), a.RefreshView())
    }
    async ITv(t)
    {
        var a = await this.zFS();
        void 0 !== a && (a.BindExData(t; this.dB; this.qiy), a.BindTouchInput(this.nPM); a.OnClickItem = this.l4S; this.YFS(a, t.MyConfigId); this.gTv.push(a); this.dhM.Bind(a); a.SetItemActive(!0), a.RefreshView(); this.avM) && a.RefreshWeaponQualityFx()
    }
    async XFS()
    {
        if (!this.kFS.Empty) return this.kFS.Pop();
        var t = this.GetItem(2);
        a = this.GetItem(3);
        if (void 0 !== t && void 0 !== a)
        {
            t = LguiUtil_1.LguiUtil.CopyItem(t, a);
            if (void 0 !== t) return t.SetUIActive(!0), await (a = new DangoBrawlOutBackpackBag_1.DangoBrawlOutBackpackBag).CreateThenShowByActorAsync(t.GetOwner()), a
        }
    }
    async zFS()
    {
        if (!this.GFS.Empty) return this.GFS.Pop();
        var t = this.GetItem(1);
        a = this.GetItem(4);
        if (void 0 !== t && void 0 !== a)
        {
            t = LguiUtil_1.LguiUtil.CopyItem(t, a);
            if (void 0 !== t) return t.SetUIActive(!0), await (a = new DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem).CreateThenShowByActorAsync(t.GetOwner()), a
        }
    }
    fhM(t)
    {
        this.Xpt !== t && (this.ClearItemSelected(), (this.Xpt = t) instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem ? t.SetSelected(!0; this.qGe) : t.SetSelected(!0));
        this.OnItemClick?.(t)
    }
    jFS()
    {
        this.Xpt = void 0;
        this.dhM.Clear();
        this.nPM.Reset();
        for (const t of this.mTv) t.OnClickItem = void 0, t.ResetOnInit();
        this.kFS.Push(t);
        for (const a of this.gTv) a.OnClickItem = void 0, a.ResetOnInit();
        this.GFS.Push(a);
        this.mTv.splice(0);
        this.gTv.splice(0);
        this.qGe.length = 0
    }
    $FS(t)
    {
        for (; !t.Empty;) t.Pop().Destroy()
    }
}
exports.DangoBrawlOutBackpackPanel = DangoBrawlOutBackpackPanel;
//# sourceMappingURL=DangoBrawlOutBackpackPanel.js.map
