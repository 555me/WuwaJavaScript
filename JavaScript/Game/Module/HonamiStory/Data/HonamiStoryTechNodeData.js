"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryTechNodeData = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
class HonamiStoryTechNodeData
{

    constructor(t)
    {

        this.Lo = void 0;
        this.LEm = 0;
        this.Lo = t
    }
    SetNodeStatus(t)
    {

        1 === t ? this.LEm = 1 : 2 === t && (this.LEm = 2)
    }
    get GetNodeStatus()
    {

        return this.LEm
    }
    get PreNodeIsActive()
    {

        for (const t of this.Lo.PreId)
            if (2 !== ModelManager_1.ModelManager.HonamiStoryModel.GetTechNodeData(t).GetNodeStatus) return !1;
        return !0
    }
    get Id()
    {

        return this.Lo.Id
    }
    get GetConfig()
    {

        return this.Lo
    }
}
exports.HonamiStoryTechNodeData = HonamiStoryTechNodeData;
//# sourceMappingURL=HonamiStoryTechNodeData.js.map
