"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOutBackpackItemBase = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../../Core/Common/Info");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlItemViewBase_1 = require("../DangoBrawlItemViewBase");
class DangoBrawlOutBackpackItemBase extends DangoBrawlItemViewBase_1.DangoBrawlItemViewBase
{
    constructor()
    {
        super(...arguments);
        this.OnClickItem = void 0;
        this.CanSelect = !0;
        this.AutoSetPosition = !0;
        this.IsSelected = !1;
        this.Position = Vector2D_1.Vector2D.Create();
        this.Offset = Vector2D_1.Vector2D.Create();
        this.OutGridSize = 0;
        this.PeM = Vector_1.Vector.Create();
        this.beM = 0;
        this.DeM = void 0;
        this.KKM = void 0;
        this.Ngo = t =>
        {
            Info_1.Info.IsInTouch() && this.KKM?.OnPointerDown(this, t)
        };
        this.GFo = t =>
        {
            void 0 !== this.MyItemData && this.CanSelect && this.N$M(t) && (this.RootItem?.SetAsLastHierarchy(); this.$Sy(!0); this.OnClickItem?.(this))
        }
    }
    get MyItemData()
    {
        return this.ItemData
    }
    get TexIcon()
    {
        return this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.Icon)
    }
    get TexIconMask()
    {
        return this.GetTexture(DangoBrawlItemViewBase_1.EBaseComponents.IconMask)
    }
    OnStart()
    {
        super.OnStart();
        this.WSy();
        this.$Sy(!1)
    }
    OnBeforeDestroy()
    {
        this.KSy(), super.OnBeforeDestroy()
    }
    BindExData(t, i, e)
    {
        this.ItemData = t;
        this.OutGridSize = i;
        this.GridSize = i;
        this.Offset.Set(e.X, e.Y)
    }
    BindTouchInput(t)
    {
        this.KKM = t
    }
    ResetOnInit()
    {
        this.IsSelected = !1;
        this.$Sy(!1);
        this.ApplyIconScale(1);
        this.SetItemActive(!1);
        this.KKM = void 0
    }
    ApplyIconScale(t)
    {
        this.PeM.Set(t, t, t);
        var i = this.PeM.ToUeVectorOld();
        t = [];
        this.CollectIconTextures(t);
        for (const e of t) e?.SetRelativeScale3D(i)
    }
    SetSelected(t)
    {
        var i;
        this.CanSelect && (i = this.IsSelected, (this.IsSelected = t) !== i && this.QKM(t ? DangoBrawlDefine_1.DangoBrawlSeqKey.ItemUnSelect : DangoBrawlDefine_1.DangoBrawlSeqKey.ItemDrop); this.$Sy(t), t ? (this.RootItem?.SetAsLastHierarchy(), i || this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.ItemDrop)) : i && this.SequencePlayer?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.ItemUnSelect))
    }
    QKM(t)
    {
        this.SequencePlayer?.StopSequenceByKey(t, !1, !0)
    }
    SetCanSelect(t)
    {
        this.CanSelect = t
    }
    SetAutoSetPosition(t)
    {
        this.AutoSetPosition = t
    }
    SetItemActive(t)
    {
        this.RootItem?.SetUIActive(t)
    }
    $Sy(t)
    {
        this.GetItem(DangoBrawlItemViewBase_1.EBaseComponents.PnlFrame)?.SetUIActive(t)
    }
    RefreshView()
    {
        var t = this.MyItemData;
        void 0 !== t && (this.RefreshIcon(); this.RefreshBoundSize(t.Rotate); this.ApplyRotationToPnlRotate(t.Rotate); this.RefreshPosition(); this.RefreshShadow(t.Rotate))
    }
    RefreshIcon()
    {
        var t = this.MyItemData;
        if (void 0 !== t)
        {
            var i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(t.MyConfigId);
            if (void 0 !== i)
            {
                const h = t.MyConfigId;
                t = i.IconRaycast;
                if ((h !== this.beM || t !== this.DeM) && t)
                {
                    const o = [];
                    this.CollectIconTextures(o), 0 !== o.length && (this.AeM(!1); this.beM = h; this.DeM = t, ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.LGUIVertsData, (t, i) =>
                    {
                        if (void 0 !== t && t.IsValid() && void 0 !== this.MyItemData && h === this.MyItemData.MyConfigId)
                        {
                            var e = void 0 === t.SourceAsset ? "" : UE.KismetSystemLibrary.GetPathName(t.SourceAsset);
                            for (const s of o)
                                if (void 0 !== s && s.IsValid())
                                {
                                    const r = s;
                                    this.SetTextureByPath(e, r, void 0; t =>
                                    {
                                        t && void 0 !== this.MyItemData && h === this.MyItemData.MyConfigId && (r?.SetSizeFromTexture(), r?.SetUIActive(!0))
                                    })
                                }(this.DraggableComponent?.GetOwner()?.GetComponentByClass(UE.UIRaycastRangeComponent.StaticClass()))?. SetVertsData(t)
                        }
                    }))
                }
            }
        }
    }
    AeM(t)
    {
        var i = [];
        this.CollectIconTextures(i);
        for (const e of i) e?.SetUIActive(t)
    }
    RefreshPosition()
    {
        var t = this.MyItemData;
        void 0 !== t && this.AutoSetPosition && void 0 !== this.RootItem && this.RootItem.IsValid() && (t = t.LeftTopPos; this.Position.Set(t.ColIndex * this.OutGridSize + this.Offset.X, -t.RowIndex * this.OutGridSize + this.Offset.Y); this.RootItem.SetAnchorOffset(this.Position.ToUeVector2D()))
    }
    EnableFloatAnim()
    {
        return !0
    }
    WSy()
    {
        var t = this.DraggableComponent;
        void 0 !== t && (t.OnPointerDownCallBack.Bind(this.Ngo), t.OnPointerUpCallBack.Bind(this.GFo), t.OnPointerCancelCallBack.Bind(this.GFo))
    }
    KSy()
    {
        var t = this.DraggableComponent;
        void 0 !== t && (t.OnPointerDownCallBack.Unbind(), t.OnPointerUpCallBack.Unbind(), t.OnPointerCancelCallBack.Unbind())
    }
    N$M(t)
    {
        return Info_1.Info.IsInKeyBoard() ? this.XKM(t) : !Info_1.Info.IsInTouch() || this.YKM(t)
    }
    XKM(t)
    {
        return 2 !== t?.mouseButtonType
    }
    YKM(t)
    {
        return this.KKM?.TryAcceptPointerUp(this, t) ?? !0
    }
}
exports.DangoBrawlOutBackpackItemBase = DangoBrawlOutBackpackItemBase;
//# sourceMappingURL=DangoBrawlOutBackpackItemBase.js.map
