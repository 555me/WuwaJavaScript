"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestMultiLineComponentData = void 0;
const QuestMultiLineConfig_1 = require("../QuestMultiLineConfig");
class QuestMultiLineComponentData
{
    constructor(t)
    {
        this.Lo = void 0;
        this.Lo = QuestMultiLineConfig_1.QuestMultiLineConfig.GetComponentConfigById(t)
    }
    get Id()
    {
        return this.Lo.Id
    }
    get Location()
    {
        return this.Lo.Location
    }
    get TipsTitle()
    {
        return this.Lo.TipsTitle
    }
    get TipsDesc()
    {
        return this.Lo.TipsDesc
    }
    get AnimMovePoint()
    {
        return this.Lo.AnimMovePoint
    }
    get Type()
    {
        return this.Lo.Type
    }
    get FightingArea()
    {
        return this.Lo.Location.X
    }
    get StatusType()
    {
        return this.Lo.StatusType
    }
    get ComponentIcon()
    {
        return this.Lo.ComponentIcon
    }
    get MultiPersonAvatar()
    {
        return this.Lo.MultiPersonAvatar
    }
    get ComponentQualityFrame()
    {
        return this.Lo.ComponentQualityFrame
    }
    get ComponentQualityFrameHold()
    {
        return this.Lo.ComponentQualityFrameHold
    }
    get HeadIconBgInTip()
    {
        return this.Lo.HeadIconBgInTip
    }
    get TipsQualityBg()
    {
        return this.Lo.TipsQualityBg
    }
    get TipsArea()
    {
        return this.Lo.TipsArea
    }
    get TipsStatusDesc()
    {
        return this.Lo.TipsStatusDesc
    }
    get BranchFinishQuestNode()
    {
        return this.Lo.BranchFinishQuestNode
    }
    get OnGoingDesc()
    {
        return this.Lo.OnGoingDesc
    }
    get MoveSpeed()
    {
        return this.Lo.MoveSpeed
    }
    get PathSpeed()
    {
        return this.Lo.PathSpeed
    }
    get HeadLoopEffect()
    {
        return this.Lo.HeadLoopEffect
    }
}
exports.QuestMultiLineComponentData = QuestMultiLineComponentData;
//# sourceMappingURL=QuestMultiLineComponentData.js.map
