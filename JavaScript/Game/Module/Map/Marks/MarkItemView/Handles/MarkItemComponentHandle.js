"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MarkItemComponentHandle = void 0;
const MapDefine_1 = require("../../../MapDefine");
class MarkItemComponentHandle
{

    constructor(t)
    {

        this.Context = void 0;
        this.ComponentInternal = void 0;
        this.Context = t
    }
    Init()
    {

        this.OnInit()
    }
    Update()
    {

        void 0 === this.Context.MarkItemEntity || this.Context.MarkItem.IsDestroy && !MapDefine_1.hasSingleComponentMarkType.has(this.Context.MarkItem.MarkType) || this.OnUpdate()
    }
    SetVisible(t)
    {

        void 0 === this.Context.MarkItemEntity || this.Context.MarkItem.IsDestroy && !MapDefine_1.hasSingleComponentMarkType.has(this.Context.MarkItem.MarkType) || this.OnSetVisible(t)
    }
    ApplyModified()
    {

        void 0 === this.Context.MarkItemEntity || this.Context.MarkItem.IsDestroy && !MapDefine_1.hasSingleComponentMarkType.has(this.Context.MarkItem.MarkType) || this.OnApplyModified()
    }
    Dispose()
    {

        this.OnDispose()
    }
    OnInit()
    {}
    OnUpdate()
    {}
    OnDispose()
    {

        this.DestroyComponent()
    }
    OnSetVisible(t)
    {}
    OnApplyModified()
    {}
    async PreloadComponentAsync()
    {

        await this.LoadComponentAsync()
    }
    async LoadComponentAsync()
    {

        return new Promise(t =>
        {

            t(this.ComponentInternal)
        })
    }
    GetOrCreateComponent()
    {

        return this.ComponentInternal
    }
    DestroyComponent()
    {

        void 0 !== this.ComponentInternal && (this.ComponentInternal.RecycleToPool(); this.ComponentInternal = void 0)
    }
    IsComponentValid(t)
    {

        return !!(t.IsStart || t.IsShowOrShowing || t.IsHideOrHiding)
    }
}
exports.MarkItemComponentHandle = MarkItemComponentHandle;
//# sourceMappingURL=MarkItemComponentHandle.js.map
