"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MarkPanelBase = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiActorPool_1 = require("../../../../Ui/UiActorPool");
MarkSpritePool_1 = require("../../Container/MarkSpritePool");
class MarkPanelBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super();
        this.SkipDestroyActor = !0
    }
    get LoadingPromise()
    {
        return this.LoadingPromiseInner
    }
    async CreateByPoolResourceIdAsync(i, t)
    {
        i = await this.Bh_(i, t);
        i && (await this.CreateByActorAsync(i.Actor, t); this.RootItem?.SetChildrenAdditionalRenderOrder(t.GetAdditionalRenderOrder()))
    }
    async CreateThenShowByPoolResourceIdAsync(i, t)
    {
        i = await this.Bh_(i, t);
        i && await this.CreateThenShowByActorAsync(i.Actor, t)
    }
    async Bh_(i, t)
    {
        i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i);
        if (MarkPanelBase.MIM(t))
        {
            i = await UiActorPool_1.UiActorPool.GetAsync(i);
            if (i)
            {
                var e = i.UiItem;
                if (!this.IsDestroyOrDestroying && !this.WaitToDestroy && MarkPanelBase.MIM(t) && i.IsValid && e?.IsValid()) return e.SetUIParent(t);
                this.Dh_ = i;
                UiActorPool_1.UiActorPool.RecycleAsync(i, i.Path)
            }
        }
    }
    static MIM(i)
    {
        return !0 === i?.IsValid() && !0 === i.GetOwner()?.IsValid()
    }
    RecycleToPool()
    {
        this.qh_()
    }
    async qh_()
    {
        this.LoadingPromise && (await this.LoadingPromise; this.LoadingPromiseInner = void 0);
        this.Destroy(), void 0 !== this.Dh_ && (UiActorPool_1.UiActorPool.RecycleAsync(this.Dh_; this.Dh_.Path); this.Dh_ = void 0)
    }
    OnAfterHide()
    {
        MarkSpritePool_1.MarkSpritePool.UnRef(this.ComponentId)
    }
    SetSpriteByPath(t, e, i; s = void 0; r = void 0)
    {
        var a;
        StringUtils_1.StringUtils.IsEmpty(t) ? r?.(!1) : (a = MarkSpritePool_1.MarkSpritePool.Get(this.ComponentId, t))?.IsValid() ? (e.SetSprite(a, i), r && r(!0)) : super.SetSpriteByPath(t, e, i, s; i =>
        {
            i && MarkSpritePool_1.MarkSpritePool.Ref(this.ComponentId, t; e.GetSprite()), r && r(i)
        })
    }
    SetVisible(i)
    {
        i ? (this.rBc(); this.RootItem?.bIsUIActive || this.SetUiActive(!0)) : (this.oBc(); this.RootItem.SetAnchorOffsetX(MathUtils_1.MathUtils.Int32Max))
    }
    oBc()
    {
        this.iBc = this.RootItem.GetAnchorOffsetX()
    }
    rBc()
    {
        void 0 !== this.iBc && this.RootItem.SetAnchorOffsetX(this.iBc)
    }
}
exports.MarkPanelBase = MarkPanelBase;
//# sourceMappingURL=MarkPanelBase.js.map
