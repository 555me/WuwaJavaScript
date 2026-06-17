"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelRangeDebugDrawModel = exports.LevelRangeDrawVolumeCache = exports.LevelRangeDrawData = exports.LevelRangeTreeReferenceData = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
class LevelRangeTreeReferenceData
{

    constructor()
    {

        this.LevelPlayIds = new Set;
        this.PbDataIds = new Set
    }
}
exports.LevelRangeTreeReferenceData = LevelRangeTreeReferenceData;
class LevelRangeDrawData
{

    constructor()
    {

        this.Enable = !0;
        this.LinearColor = void 0
    }
}
exports.LevelRangeDrawData = LevelRangeDrawData;
class LevelRangeDrawVolumeCache
{

    constructor()
    {

        this.Actor = void 0;
        this.DrawData = void 0
    }
}
exports.LevelRangeDrawVolumeCache = LevelRangeDrawVolumeCache;
class LevelRangeDebugDrawModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.DrawDataMap = void 0;
        this.DrawMode = 0;
        this.DrawRemainTime = 0;
        this.QuestReferenceDataMap = void 0;
        this.LevelPlayReferenceDataMap = void 0;
        this.DrawVolumeCache = void 0
    }
}
exports.LevelRangeDebugDrawModel = LevelRangeDebugDrawModel;
//# sourceMappingURL=LevelRangeDebugDrawModel.js.map
