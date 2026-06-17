"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CharRenderBase = void 0;
const Stats_1 = require("../../../../Core/Common/Stats");
class CharRenderBase
{

    constructor()
    {

        this.RenderComponent = void 0;
        this.RenderStat = void 0;
        this.jlr = !1
    }
    GetIsInitSuc()
    {

        return this.jlr
    }
    GetRenderingComponent()
    {

        return this.RenderComponent
    }
    OnInitSuccess()
    {

        this.jlr = !0
    }
    GetRenderStat()
    {

        return this.RenderStat || (this.RenderStat = Stats_1.Stat.Create(this.GetStatName()));
        this.RenderStat
    }
    Awake(t)
    {

        this.RenderComponent = t
    }
    Start()
    {}
    Update()
    {}
    LateUpdate()
    {}
    Destroy()
    {}
    OnResetRenderState()
    {}
    PreBodyInfoRuntimeInit(t)
    {}
    PostBodyInfoRuntimeInit(t)
    {}
    GetDeltaTime()
    {

        return this.RenderComponent.GetDeltaTime()
    }
}
exports.CharRenderBase = CharRenderBase;
//# sourceMappingURL=CharRenderBase.js.map
