"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseDragModeStrategy = void 0;
class BaseDragModeStrategy
{
    constructor()
    {
        this.Host = void 0
    }
    OnActivate(t)
    {
        this.Host = t
    }
    OnDeactivate()
    {}
    BeginDrag()
    {
        this.Host?.RunCommonBeginDrag()
    }
    EndDrag()
    {}
}
exports.BaseDragModeStrategy = BaseDragModeStrategy;
//# sourceMappingURL=BaseDragModeStrategy.js.map
