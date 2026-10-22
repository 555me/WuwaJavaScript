"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlItemViewBase = exports.EBaseComponents = void 0;
const UE = require("ue");
ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlBackpackItemData_1 = require("../Datas/DangoBrawlBackpackItemData");
DangoBrawlUtil_1 = require("../Util/DangoBrawlUtil");
var EBaseComponents;
! function (e)
{
    e[e.Dragable = 1] = "Dragable";
    e[e.Icon = 2] = "Icon";
    e[e.IconMask = 3] = "IconMask";
    e[e.PnlOffset = 4] = "PnlOffset";
    e[e.PnlRotate = 5] = "PnlRotate";
    e[e.PnlFrame = 6] = "PnlFrame";
    e[e.Toggle = 7] = "Toggle";
    e[e.ItemSellFx = 8] = "ItemSellFx"
}(EBaseComponents = exports.EBaseComponents || (exports.EBaseComponents = {}));
class DangoBrawlItemViewBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ActData = void 0;
        this.ItemData = void 0;
        this.GridSize = 0;
        this.Location = new UE.Vector(0, 0, 0);
        this.SequencePlayer = void 0;
        this.lzS = e =>
        {
            this.OnStartSequenceEvent(e)
        };
        this._zS = e =>
        {
            this.OnEndSequenceEvent(e)
        };
        this.uzS = e =>
        {
            this.OnPointerEnter(e)
        };
        this.czS = e =>
        {
            this.OnPointerExit(e)
        }
    }
    get Toggle()
    {
        return this.GetExtendToggle(EBaseComponents.Toggle)
    }
    get DraggableComponent()
    {
        return this.GetDraggable(EBaseComponents.Dragable)
    }
    get Uid()
    {
        return this.ItemData?.MyUid ?? -1
    }
    get ConfigId()
    {
        return this.ItemData?.MyConfigId ?? -1
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EBaseComponents.Dragable, UE.UIDraggableComponent], [EBaseComponents.Icon, UE.UITexture], [EBaseComponents.IconMask, UE.UITexture], [EBaseComponents.PnlOffset, UE.UIItem], [EBaseComponents.PnlRotate, UE.UIItem], [EBaseComponents.PnlFrame, UE.UIItem], [EBaseComponents.Toggle, UE.UIExtendToggle], [EBaseComponents.ItemSellFx, UE.UIItem]]
    }
    OnStart()
    {
        this.dzS();
        this.kyr()
    }
    OnBeforeDestroy()
    {
        this.SWe();
        this.jyr()
    }
    kyr()
    {
        this.jyr();
        var e = this.GetRootItem();
        void 0 !== e && (this.SequencePlayer = new UiSequencePlayer_1.UiSequencePlayer(e); this.SequencePlayer.BindOnStartSequenceEvent(this.lzS); this.SequencePlayer.BindOnEndSequenceEvent(this._zS))
    }
    jyr()
    {
        this.SequencePlayer?.Clear();
        this.SequencePlayer = void 0
    }
    dzS()
    {
        var e = this.GetExtendToggle(EBaseComponents.Toggle);
        void 0 !== e && (e.OnPointEnterCallBack.Bind(this.uzS), e.OnPointExitCallBack.Bind(this.czS))
    }
    SWe()
    {
        var e = this.GetExtendToggle(EBaseComponents.Toggle);
        void 0 !== e && (e.OnPointEnterCallBack.Unbind(), e.OnPointExitCallBack.Unbind())
    }
    BindData(e, t; i = 0)
    {
        this.ActData = e;
        this.ItemData = t;
        this.GridSize = i
    }
    SetSelected(e)
    {
        this.GetItem(EBaseComponents.PnlFrame)?.SetUIActive(e), e && this.RootItem?.SetAsLastHierarchy()
    }
    ResetOnInit()
    {
        this.RootItem?.SetUIActive(!1)
    }
    RefreshBoundSize(e)
    {
        var t;
        void 0 === this.RootItem || !this.RootItem.IsValid() || this.GridSize <= 0 || void 0 === this.ItemData || (e = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(this.ItemData.MyConfigId, e),
        {
            RowSize: e,
            ColSize: t
        } = DangoBrawlUtil_1.DangoBrawlUtil.GetBoundSize(e); this.RootItem.SetWidth(t * this.GridSize); this.RootItem.SetHeight(e * this.GridSize))
    }
    RefreshShadow(e)
    {
        var t = this.GetTexture(EBaseComponents.Icon)?.GetOwner()?.GetComponentByClass(UE.UIEffectShadow.StaticClass());
        void 0 !== t && t.IsValid() && (t.shadowOffset = DangoBrawlUtil_1.DangoBrawlUtil.GetShadowOffset(e))
    }
    ApplyRotationToPnlRotate(e)
    {
        var t, i;
        s = this.GetItem(EBaseComponents.PnlRotate);
        void 0 !== s && s.IsValid() && void 0 !== this.ItemData && (i = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(this.ItemData.MyConfigId, DangoBrawlDefine_1.EDangoBrawlRotate.Direction0),
        {
            RowSize: i,
            ColSize: t
        } = DangoBrawlUtil_1.DangoBrawlUtil.GetBoundSize(i), i <= 0 || t <= 0 || (i = DangoBrawlDefine_1.DangoBrawlConst.DangoBrawlRotateAngle.length > e ? DangoBrawlDefine_1.DangoBrawlConst.DangoBrawlRotateAngle[e] : 0; s.SetUIRelativeRotation(new UE.Rotator(0, i, 0))))
    }
    RefreshPosition()
    {
        var e;
        void 0 !== this.RootItem && this.RootItem.IsValid() && this.ItemData instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData && (e = this.ItemData.MyLeftTopPos; this.Location.X = e.ColIndex * this.GridSize; this.Location.Y = -e.RowIndex * this.GridSize; this.Location.Z = 0; this.RootItem.SetUIRelativeLocation(this.Location))
    }
    RefreshIcon()
    {
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.ItemData.MyConfigId);
        if (void 0 !== e)
        {
            const o = [];
            if (this.CollectIconTextures(o), 0 !== o.length)
            {
                const a = this.ItemData.MyConfigId;
                var t = this.GetIconScale(e);
                e = e.IconRaycast;
                for (const i of o) i?.SetRelativeScale3D(new UE.Vector(t, t, t));
                e && ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.LGUIVertsData, (e, t) =>
                {
                    if (void 0 !== e && e.IsValid() && a === this.ItemData.MyConfigId)
                    {
                        var i = void 0 === e.SourceAsset ? "" : UE.KismetSystemLibrary.GetPathName(e.SourceAsset);
                        for (const s of o)
                            if (void 0 !== s && s.IsValid())
                            {
                                const n = s;
                                this.SetTextureByPath(i, n, void 0; e =>
                                {
                                    e && a === this.ItemData.MyConfigId && n?.SetSizeFromTexture()
                                })
                            }(this.GetDraggable(EBaseComponents.Dragable)?.GetOwner()?.GetComponentByClass(UE.UIRaycastRangeComponent.StaticClass()))?. SetVertsData(e)
                    }
                })
            }
        }
    }
    GetIconScale(e)
    {
        return e.IconBackpackScale
    }
    RefreshQualityFx(e, t, i)
    {
        var s = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(this.ItemData.MyConfigId);
        n = s?.Quality ?? 0;
        s = s?.UINiagaraType ?? 0;
        o = 1 === s;
        s = 2 === s;
        a = !o && !s && n >= DangoBrawlDefine_1.EDangoBrawlItemQuality.Orange;
        e?.SetUIActive(o), t?.SetUIActive(s), i?.SetUIActive(a), i?.SetRelativeScale3D(DangoBrawlUtil_1.DangoBrawlUtil.GetFxScale(this.ItemData.MyConfigId)), i?.SetChangeColor(n >= DangoBrawlDefine_1.EDangoBrawlItemQuality.Red, i.changeColor)
    }
    EnableFloatAnim()
    {
        return !0
    }
    CollectIconTextures(e)
    {
        var t = this.GetTexture(EBaseComponents.Icon);
        t = (void 0 !== t && e.push(t); this.GetTexture(EBaseComponents.IconMask));
        void 0 !== t && e.push(t)
    }
    OnStartSequenceEvent(e)
    {}
    OnEndSequenceEvent(e)
    {}
    OnPointerEnter(e)
    {
        this.EnableFloatAnim() && this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackItemFloatIn)
    }
    OnPointerExit(e)
    {
        this.EnableFloatAnim() && this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackItemFloatOut)
    }
}
exports.DangoBrawlItemViewBase = DangoBrawlItemViewBase;
//# sourceMappingURL=DangoBrawlItemViewBase.js.map
