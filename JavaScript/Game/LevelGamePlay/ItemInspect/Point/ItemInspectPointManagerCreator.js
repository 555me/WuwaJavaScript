"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.createPointManager = void 0;
const SequenceUnlockPointManager_1 = require("./SequenceUnlockPointManager");

function createPointManager(e)
{

    let n = void 0;
    if (n = 0 === e.Type ? new SequenceUnlockPointManager_1.SequenceUnlockPointManager : n) return n.Init(e), n
}
exports.createPointManager = createPointManager;
//# sourceMappingURL=ItemInspectPointManagerCreator.js.map
