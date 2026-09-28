"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityAttributeComponent = void 0;
const ActivityGameplayComponentBase_1 = require("./ActivityGameplayComponentBase");
class ActivityAttributeComponent extends ActivityGameplayComponentBase_1.ActivityGameplayComponentBase
{
    constructor()
    {
        super(...arguments);
        this.ZLv = new Map;
        this.ewv = new Map
    }
    SetAttribute(t, e)
    {
        const i = this.ZLv.get(t) ?? 0;
        this.ZLv.set(t, e);
        t = this.ewv.get(t);
        t && t.forEach(t =>
        {
            t(i, e)
        })
    }
    GetAttribute(t)
    {
        return this.ZLv.get(t) ?? 0
    }
    HasAttribute(t)
    {
        return this.ZLv.has(t)
    }
    AddChangedListener(t, e)
    {
        let i = this.ewv.get(t);
        i || (i = new Set; this.ewv.set(t, i)), i.add(e)
    }
    RemoveChangedListener(t, e)
    {
        this.ewv.get(t)?.delete(e)
    }
    ClearData()
    {
        this.ZLv.clear()
    }
    OnEnd()
    {
        this.ZLv.clear();
        this.ewv.clear()
    }
}
exports.ActivityAttributeComponent = ActivityAttributeComponent;
//# sourceMappingURL=ActivityAttributeComponent.js.map
