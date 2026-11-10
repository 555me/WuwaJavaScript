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
        this.lJS = new Stack_1.Stack;
        this._JS = new Stack_1.Stack;
        this.uJS = new Map;
        this.BIM = new DangoBrawlOutBackpackFocusMap_1.DangoBrawlOutBackpackFocusMap;
        this.zry = new Vector2D_1.Vector2D;
        this.Jry = new Vector2D_1.Vector2D;
        this.dB = 0;
        this.dJS = 0;
        this.cJS = 0;
        this.UeM = 0;
        this.BeM = DangoBrawlDefine_1.EDangoBrawlOutIconScale.None;
        this._OM = !1;
        this.Xpt = void 0;
        this.qGe = [];
        this.KKM = new DangoBrawlOutBackpackTouchInput_1.DangoBrawlOutBackpackTouchInput;
        this.OnItemClick = void 0;
        this.OnItemDeselect = void 0;
        this.xeM = t =>
        {
            void 0 !== t.MyItemData && (this.Xpt === t ? (this.ClearItemSelected(); this.OnItemDeselect?.()) : this.GIM(t))
        };
        this.xIM = () =>
        {
            var t;
            this.IsUiActiveInHierarchy() && void 0 !== (t = this.BIM.TryFindFocusItem())?.MyItemData && this.GIM(t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]]
    }
    OnStart()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangobrawlOpenItemTipsHotkeyNotify; this.xIM);
        this.GetItem(1)?.SetUIActive(!1);
        this.GetItem(2)?.SetUIActive(!1);
        var t = this.GetItem(3);
        a = this.GetItem(4);
        void 0 !== t && void 0 !== a && (this.zry.Set(-t.Width / 2, t.Height / 2); this.Jry.Set(-a.Width / 2, a.Height / 2))
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangobrawlOpenItemTipsHotkeyNotify; this.xIM);
        this.ClearItemSelected();
        this.CJS();
        this.pJS(this.lJS);
        this.pJS(this._JS);
        this.uJS.clear()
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
        this.BeM = t
    }
    SetEnableWeaponQualityFx(t)
    {
        this._OM = t
    }
    GetTotalPrice()
    {
        return this.dJS
    }
    GetTotalCost()
    {
        return this.cJS
    }
    SetMaxWeight(t)
    {
        this.UeM = t
    }
    GetMaxWeight()
    {
        return this.UeM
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
        await this.Refresh(this.vJS(t))
    }
    async RefreshByBagpackData(t)
    {
        await this.Refresh(this.keM(t))
    }
    async Refresh(t)
    {
        if (this.ClearItemSelected(); this.CJS(); this.GetItem(2)?.SetUIActive(!1); this.GetItem(1)?.SetUIActive(!1); this.GeM(t); this.OeM(t); this.qGe.length = 0; this.qGe.push(...t), 0 !== t.length)
        {
            var a = [];
            i = [];
            for (const r of t)(r.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item ? i : a).push(r);
            var e = [];
            for (const s of a) e.push(this.ETv(s));
            for (const n of i) e.push(this.ITv(n));
            0 < e.length && await Promise.all(e), DangoBrawlOutBackpackPanel.OIM(this.mTv), DangoBrawlOutBackpackPanel.OIM(this.gTv)
        }
    }
    static OIM(t)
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
    GeM(t)
    {
        this.dJS = 0;
        this.cJS = 0;
        for (const i of t)
        {
            var a;
            i.MyConfigId <= 0 || void 0 !== (a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(i.MyConfigId)) && (this.dJS += a.Price; this.cJS += a.Cost)
        }
    }
    OeM(t)
    {
        if (this.uJS.clear(); this.BeM !== DangoBrawlDefine_1.EDangoBrawlOutIconScale.None)
            for (const i of t)
            {
                var a;
                i.MyConfigId <= 0 || this.uJS.has(i.MyConfigId) || void 0 !== (a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(i.MyConfigId)) && this.uJS.set(i.MyConfigId; this.qeM(a; this.BeM))
            }
    }
    qeM(t, a)
    {
        return (a = a) === DangoBrawlDefine_1.EDangoBrawlOutIconScale.Backpack ? t.IconBackpackScale : a === DangoBrawlDefine_1.EDangoBrawlOutIconScale.Shop ? t.IconShopScale : a === DangoBrawlDefine_1.EDangoBrawlOutIconScale.Occupation ? t.IconOccupationScale : a === DangoBrawlDefine_1.EDangoBrawlOutIconScale.Role ? t.IconRoleScale : a === DangoBrawlDefine_1.EDangoBrawlOutIconScale.Battle ? t.IconBattleScale : a === DangoBrawlDefine_1.EDangoBrawlOutIconScale.RoleDetail ? t.IconRoleDetailScale : 1
    }
    EJS(t, a)
    {
        a = this.uJS.get(a) ?? 1;
        t.ApplyIconScale(a)
    }
    vJS(t)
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
    keM(t)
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
        var a = await this.MJS();
        void 0 !== a && (a.BindExData(t; this.dB; this.zry), a.BindTouchInput(this.KKM); a.OnClickItem = this.xeM; this.EJS(a, t.MyConfigId); this.mTv.push(a); this.BIM.Bind(a); a.SetItemActive(!0), a.RefreshView())
    }
    async ITv(t)
    {
        var a = await this.IJS();
        void 0 !== a && (a.BindExData(t; this.dB; this.Jry), a.BindTouchInput(this.KKM); a.OnClickItem = this.xeM; this.EJS(a, t.MyConfigId); this.gTv.push(a); this.BIM.Bind(a); a.SetItemActive(!0), a.RefreshView(); this._OM) && a.RefreshWeaponQualityFx()
    }
    async MJS()
    {
        if (!this.lJS.Empty) return this.lJS.Pop();
        var t = this.GetItem(2);
        a = this.GetItem(3);
        if (void 0 !== t && void 0 !== a)
        {
            t = LguiUtil_1.LguiUtil.CopyItem(t, a);
            if (void 0 !== t) return t.SetUIActive(!0), await (a = new DangoBrawlOutBackpackBag_1.DangoBrawlOutBackpackBag).CreateThenShowByActorAsync(t.GetOwner()), a
        }
    }
    async IJS()
    {
        if (!this._JS.Empty) return this._JS.Pop();
        var t = this.GetItem(1);
        a = this.GetItem(4);
        if (void 0 !== t && void 0 !== a)
        {
            t = LguiUtil_1.LguiUtil.CopyItem(t, a);
            if (void 0 !== t) return t.SetUIActive(!0), await (a = new DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem).CreateThenShowByActorAsync(t.GetOwner()), a
        }
    }
    GIM(t)
    {
        this.Xpt !== t && (this.ClearItemSelected(), (this.Xpt = t) instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem ? t.SetSelected(!0; this.qGe) : t.SetSelected(!0));
        this.OnItemClick?.(t)
    }
    CJS()
    {
        this.Xpt = void 0;
        this.BIM.Clear();
        this.KKM.Reset();
        for (const t of this.mTv) t.OnClickItem = void 0, t.ResetOnInit();
        this.lJS.Push(t);
        for (const a of this.gTv) a.OnClickItem = void 0, a.ResetOnInit();
        this._JS.Push(a);
        this.mTv.splice(0);
        this.gTv.splice(0);
        this.qGe.length = 0
    }
    pJS(t)
    {
        for (; !t.Empty;) t.Pop().Destroy()
    }
}
exports.DangoBrawlOutBackpackPanel = DangoBrawlOutBackpackPanel;
//# sourceMappingURL=DangoBrawlOutBackpackPanel.js.map
