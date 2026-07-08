"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KuroSplineConstrainedDragFactory = void 0;
const KuroSplineConstrainedDragImpl_1 = require("./KuroSplineConstrainedDragImpl");
class KuroSplineConstrainedDragFactory
{
    static Create(r)
    {
        return new KuroSplineConstrainedDragImpl_1.TsKuroSplineConstrainedDragImpl(r)
    }
}
exports.KuroSplineConstrainedDragFactory = KuroSplineConstrainedDragFactory;
//# sourceMappingURL=KuroSplineConstrainedDragFactory.js.map
