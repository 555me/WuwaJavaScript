"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOccupationBackpackPanel = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../../Core/Common/Info");
Stack_1 = require("../../../../../../../Core/Container/Stack");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlOutBackpackItemData_1 = require("../../Datas/DangoBrawlOutBackpackItemData");
DangoBrawlSmallTips_1 = require("../ItemTips/DangoBrawlSmallTips");
DangoBrawlOutBackpackBag_1 = require("../OutBackpack/DangoBrawlOutBackpackBag");
DangoBrawlOutBackpackBagItem_1 = require("../OutBackpack/DangoBrawlOutBackpackBagItem");
DangoBrawlOutBackpackFocusMap_1 = require("../OutBackpack/DangoBrawlOutBackpackFocusMap");
class DangoBrawlOccupationBackpackPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OnItemClick = void 0;
        this.OnSmallTipsLock = void 0;
        this.SSf = void 0;
        this.mTv = [];
        this.gTv = [];
        this.kFS = new Stack_1.Stack;
        this.GFS = new Stack_1.Stack;
        this.Giy = new Vector2D_1.Vector2D;
        this.qiy = new Vector2D_1.Vector2D;
        this.OFS = new Map;
        this.dhM = new DangoBrawlOutBackpackFocusMap_1.DangoBrawlOutBackpackFocusMap;
        this.lGS = void 0;
        this._GS = void 0;
        this.dB = 0;
        this.qFS = 0;
        this.FFS = 0;
        this.NFS = 0;
        this.VFS = [];
        this.HFS = [];
        this.qGe = [];
        this.iGS = void 0;
        this.rGS = void 0;
        this.wcM = void 0;
        this.oGS = !1;
        this.nGS = !1;
        this.sGS = void 0;
        this.aGS = void 0;
        this.uGS = () =>
        {
            DangoBrawlOccupationBackpackPanel.cGS() && !this.oGS && (this.dGS(); this.mGS(); this.iGS?.ShowTips(!1))
        };
        this.gGS = () =>
        {
            DangoBrawlOccupationBackpackPanel.cGS() && !this.oGS && this.fGS()
        };
        this.CGS = () =>
        {
            DangoBrawlOccupationBackpackPanel.cGS() && !this.nGS && (this.pGS(); this.vGS(); this.rGS?.ShowTips(!1))
        };
        this.yGS = () =>
        {
            DangoBrawlOccupationBackpackPanel.cGS() && !this.nGS && this.SGS()
        };
        this.MGS = () =>
        {
            this.oGS = !1;
            this.dGS()
        };
        this.EGS = () =>
        {
            this.nGS = !1;
            this.pGS()
        };
        this.wGS = () =>
        {
            this.dGS();
            this.oGS ? this.vGS() : (this.mGS(); this.OnSmallTipsLock?.(); this.oGS = !0; this.iGS?.ShowTips(!0))
        };
        this.LGS = () =>
        {
            this.pGS();
            this.nGS ? this.mGS() : (this.vGS(); this.OnSmallTipsLock?.(); this.nGS = !0; this.rGS?.ShowTips(!0))
        };
        this.OnClickItem = i =>
        {
            this.Ynu(i), void 0 !== i.MyItemData && this.OnItemClick?.(i.MyItemData)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [16, UE.UIButtonComponent], [12, UE.UIButtonComponent], [2, UE.UIText], [13, UE.UIText], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [17, UE.UIItem], [19, UE.UIItem]];
        this.BtnBindInfo = [[16;
this.wGS], [12;
this.LGS]]
    }
    async OnBeforeStartAsync()
    {
        await this.FGS()
    }
    OnStart()
    {
        this.GetItem(0)?.SetUIActive(!1);
        this.GetItem(1)?.SetUIActive(!0);
        this.GetItem(5)?.SetUIActive(!1);
        this.lGS?.SetUIActive(!1);
        this._GS?.SetUIActive(!1);
        var i = this.GetItem(3);
        t = this.GetItem(4);
        void 0 !== i && void 0 !== t && (this.Giy.Set(-i.Width / 2, i.Height / 2); this.qiy.Set(-t.Width / 2, t.Height / 2))
    }
    SetBagTemplate(i)
    {
        this.lGS = i
    }
    SetBagItemTemplate(i)
    {
        this._GS = i
    }
    SetSmallTipsMask(i)
    {
        this.wcM = i;
        this.iGS?.SetMaskAttach(i);
        this.rGS?.SetMaskAttach(i)
    }
    CloseSmallTips()
    {
        this.vGS();
        this.mGS()
    }
    OnBeforeDestroy()
    {
        this.HGS();
        this.ClearItemSelected();
        this.jFS();
        this.$FS(this.kFS);
        this.$FS(this.GFS)
    }
    SetGridSize(i)
    {
        this.dB = i
    }
    SetItemSelected(i, t)
    {
        for (const r of this.mTv)
        {
            var a = r.MyItemData;
            if (void 0 !== a && a.MyConfigId === i)
            {
                var a = a.LeftTopPos;
                s = a.ColIndex;
                a = a.RowIndex;
                if (s === t.ColIndex && a === t.RowIndex) return void this.Ynu(r)
            }
        }
        for (const o of this.gTv)
        {
            var e = o.MyItemData;
            if (void 0 !== e && e.MyConfigId === i)
            {
                var e = e.LeftTopPos;
                h = e.ColIndex;
                e = e.RowIndex;
                if (h === t.ColIndex && e === t.RowIndex) return void this.Ynu(o)
            }
        }
    }
    ClearItemSelected()
    {
        this.SSf?.SetSelected(!1);
        this.SSf = void 0
    }
    Ynu(i)
    {
        var t;
        this.SSf !== i && (this.SSf?.SetSelected(!1), (t = (this.SSf = i) instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem ? i : void 0) instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem ? t.SetSelected(!0; this.qGe) : i.SetSelected(!0))
    }
    GetTotalPrice()
    {
        return this.FFS
    }
    GetCoreItemDataList()
    {
        return this.HFS
    }
    lSd(i)
    {
        this.qGe.splice(0);
        this.qGe.push(...this.WFS(i));
        this.KFS()
    }
    KFS()
    {
        this.qFS = 0;
        this.FFS = 0;
        this.NFS = 0;
        this.HFS.splice(0);
        var i, t;
        a = new Set;
        for (const s of this.qGe) s.MyConfigId <= 0 || void 0 !== (i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(s.MyConfigId)) && (this.qFS += i.Cost; this.FFS += i.Price; this.NFS += i.IsSpeItem ? 1 : 0; this.OFS.has(s.MyConfigId) || this.OFS.set(s.MyConfigId, i.IconOccupationScale); this.VFS.includes(s.MyConfigId)) && !a.has(s.MyConfigId) && (a.add(s.MyConfigId), (t = new DangoBrawlInterface_1.DangoBrawlOccupationWeaponItemData).WeaponId = i.Id; t.WeaponQuality = i.Quality; t.PanelPos = s.LeftTopPos; this.HFS.push(t));
        this.HFS.sort((i, t) => t.WeaponQuality - i.WeaponQuality)
    }
    async Refresh(i, t)
    {
        this.VFS = t;
        this.lSd(i), await this.RefreshPanelsAsync()
    }
    async RefreshPanelsAsync()
    {
        this.jFS(), await this.STv();
        this.VQv();
        this.QFS()
    }
    WFS(i)
    {
        i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetLevelConfig(i);
        if (void 0 === i?.ItemList) return [];
        var t, a;
        s = [];
        for (const e of i.ItemList) "dangoBrawl" !== e.Type || (a = e.DataId; t = e.Direction, a <= 0) || (t = t, (a = new DangoBrawlOutBackpackItemData_1.DangoBrawlOutBackpackItemData(0, a, t)).LeftTopPos = new DangoBrawlInterface_1.PanelPos(e.Transform.Position.Y ?? 0, e.Transform.Position.X ?? 0), s.push(a));
        return s
    }
    async STv()
    {
        this.lGS?.SetUIActive(!1);
        this._GS?.SetUIActive(!1);
        var i = [];
        t = [];
        for (const s of this.qGe)(s.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item ? t : i).push(s);
        var a = [];
        for (const e of i) a.push(this.ETv(e));
        for (const h of t) a.push(this.ITv(h));
        0 < a.length && await Promise.all(a), DangoBrawlOccupationBackpackPanel.ghM(this.mTv), DangoBrawlOccupationBackpackPanel.ghM(this.gTv)
    }
    static ghM(i)
    {
        for (const a of i)
        {
            var t = a.MyItemData?.LeftTopPos;
            if (0 === t?.RowIndex && 0 === t.ColIndex)
            {
                a.GetRootItem()?.SetHierarchyIndex(0);
                break
            }
        }
    }
    async ETv(i)
    {
        var t = await this.XFS(i.MyConfigId);
        void 0 !== t && (t.BindExData(i; this.dB; this.Giy); t.OnClickItem = this.OnClickItem; this.YFS(t, i.MyConfigId); this.mTv.push(t); this.dhM.Bind(t); t.SetItemActive(!0), t.RefreshView())
    }
    async ITv(i)
    {
        var t = await this.zFS(i.MyConfigId);
        void 0 !== t && (t.BindExData(i; this.dB; this.qiy); t.OnClickItem = this.OnClickItem; this.YFS(t, i.MyConfigId); this.gTv.push(t); this.dhM.Bind(t); t.SetItemActive(!0), t.RefreshView())
    }
    YFS(i, t)
    {
        t = this.OFS.get(t) ?? 1;
        i.ApplyIconScale(t)
    }
    async XFS(i)
    {
        i = DangoBrawlOccupationBackpackPanel.JFS(this.kFS, i);
        if (void 0 !== i) return i;
        var i = this.lGS;
        t = this.GetItem(3);
        if (void 0 !== i && void 0 !== t)
        {
            i = LguiUtil_1.LguiUtil.CopyItem(i, t);
            if (void 0 !== i) return i.SetUIActive(!0), await (t = new DangoBrawlOutBackpackBag_1.DangoBrawlOutBackpackBag).CreateThenShowByActorAsync(i.GetOwner()), t
        }
    }
    async zFS(i)
    {
        i = DangoBrawlOccupationBackpackPanel.JFS(this.GFS, i);
        if (void 0 !== i) return i;
        var i = this._GS;
        t = this.GetItem(4);
        if (void 0 !== i && void 0 !== t)
        {
            i = LguiUtil_1.LguiUtil.CopyItem(i, t);
            if (void 0 !== i) return i.SetUIActive(!0), await (t = new DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem).CreateThenShowByActorAsync(i.GetOwner()), t
        }
    }
    static JFS(t, a)
    {
        if (!t.Empty)
        {
            if (0 < a)
            {
                var s = [];
                let i = void 0;
                for (; !t.Empty;)
                {
                    var e = t.Pop();
                    void 0 === i && e.MyItemData?.MyConfigId === a ? i = e : s.push(e)
                }
                for (let i = s.length - 1; 0 <= i; i--) t.Push(s[i]);
                if (void 0 !== i) return i
            }
            return t.Pop()
        }
    }
    VQv()
    {
        this.GetText(2)?.SetText(this.qFS.toString())
    }
    QFS()
    {
        this.GetText(13)?.SetText(this.NFS.toString())
    }
    async FGS()
    {
        this.iGS = new DangoBrawlSmallTips_1.DangoBrawlSmallTips;
        this.rGS = new DangoBrawlSmallTips_1.DangoBrawlSmallTips, await Promise.all([this.iGS.CreateByActorAsync(this.GetItem(17).GetOwner());
this.rGS.CreateByActorAsync(this.GetItem(19).GetOwner())]);
        this.iGS.SetUiActive(!1);
        this.rGS.SetUiActive(!1);
        this.iGS.SetMaskAttach(this.wcM);
        this.rGS.SetMaskAttach(this.wcM);
        this.iGS.SetKeepOpenItem(this.GetItem(1));
        this.rGS.SetKeepOpenItem(this.GetButton(12)?.GetRootComponent());
        this.iGS.OnTipsClosed = this.MGS;
        this.rGS.OnTipsClosed = this.EGS;
        this.iGS.Refresh(DangoBrawlDefine_1.EDangoBrawlTextKey.WeightTipsKey, DangoBrawlDefine_1.EDangoBrawlTextKey.WeightTipsDesc);
        this.rGS.Refresh(DangoBrawlDefine_1.EDangoBrawlTextKey.UniqueWeaponTipsKey, DangoBrawlDefine_1.EDangoBrawlTextKey.UniqueWeaponTipsDesc);
        var i = this.GetButton(16);
        i = (i?.OnPointEnterCallBack.Bind(this.uGS), i?.OnPointExitCallBack.Bind(this.gGS); this.GetButton(12));
        i?.OnPointEnterCallBack.Bind(this.CGS), i?.OnPointExitCallBack.Bind(this.yGS)
    }
    HGS()
    {
        this.dGS();
        this.pGS();
        this.oGS = !1;
        this.nGS = !1;
        var i = this.GetButton(16);
        i = (i?.OnPointEnterCallBack.Unbind(), i?.OnPointExitCallBack.Unbind(); this.GetButton(12));
        i?.OnPointEnterCallBack.Unbind(), i?.OnPointExitCallBack.Unbind(), void 0 !== this.iGS && (this.iGS.OnTipsClosed = void 0), void 0 !== this.rGS && (this.rGS.OnTipsClosed = void 0);
        this.OnSmallTipsLock = void 0
    }
    static cGS()
    {
        return !Info_1.Info.IsMobileInputModel()
    }
    fGS()
    {
        this.dGS();
        this.sGS = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.sGS = void 0;
            this.oGS || this.iGS?.Hide()
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    SGS()
    {
        this.pGS();
        this.aGS = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.aGS = void 0;
            this.nGS || this.rGS?.Hide()
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    dGS()
    {
        this.sGS?.Remove();
        this.sGS = void 0
    }
    pGS()
    {
        this.aGS?.Remove();
        this.aGS = void 0
    }
    vGS()
    {
        this.dGS();
        this.oGS = !1;
        this.iGS?.Hide()
    }
    mGS()
    {
        this.pGS();
        this.nGS = !1;
        this.rGS?.Hide()
    }
    TryGetFocusItem()
    {
        return this.dhM.TryFindFocusItem()
    }
    jFS()
    {
        this.SSf = void 0;
        this.dhM.Clear();
        for (const i of this.mTv) i.OnClickItem = void 0, i.ResetOnInit();
        this.kFS.Push(i);
        for (const t of this.gTv) t.OnClickItem = void 0, t.ResetOnInit();
        this.GFS.Push(t);
        this.mTv.splice(0);
        this.gTv.splice(0)
    }
    $FS(i)
    {
        for (; !i.Empty;) i.Pop().Destroy()
    }
}
exports.DangoBrawlOccupationBackpackPanel = DangoBrawlOccupationBackpackPanel;
//# sourceMappingURL=DangoBrawlOccupationBackpackPanel.js.map
