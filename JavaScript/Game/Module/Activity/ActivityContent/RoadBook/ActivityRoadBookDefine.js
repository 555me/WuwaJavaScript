"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoadBookLockAreaData = exports.FinalTravelTaskData = exports.MotorChallengePlayData = exports.RoadBookAreaData = exports.roadBookPhantomColorText = void 0;
exports.roadBookPhantomColorText = {

[0]: "#5F5F62",
    1: "#384BFF",
    2: "#8A00FF",
    3: "#A7974D",
    4: "#BE1327"
};
class RoadBookAreaData
{

    constructor(t)
    {

        this.AreaId = t;
        this.TravelTaskIdSet = new Set;
        this.PhantomTaskIdSet = new Set;
        this.IsUnlock = !1
    }
}
exports.RoadBookAreaData = RoadBookAreaData;
class MotorChallengePlayData
{

    constructor()
    {

        this.TabIndex = 0;
        this.PlayId = 0;
        this.JumpId = 0;
        this.NameTextId = "";
        this.RewardIds = [];
        this.IsUnlock = !1;
        this.IsNew = !1;
        this.HighestPoint = 0;
        this.ClassId = 0;
        this.CheckRedDot = void 0;
        this.CheckFinished = void 0
    }
    get HasRedDot()
    {

        return this.CheckRedDot(this.RewardIds)
    }
    get IsFinished()
    {

        return this.CheckFinished(this.RewardIds)
    }
}
exports.MotorChallengePlayData = MotorChallengePlayData;
class FinalTravelTaskData
{

    constructor()
    {

        this.Target = 1;
        this.FinishedIdSet = new Set;
        this.IsReceived = !1
    }
    get Current()
    {

        return this.FinishedIdSet.size
    }
    CanReceive()
    {

        return !this.IsReceived && this.Current === this.Target
    }
}
exports.FinalTravelTaskData = FinalTravelTaskData;
class RoadBookLockAreaData
{

    constructor(t)
    {

        this.AreaId = t;
        this.ConditionGroupId = 0;
        this.JumpId = 0
    }
}
exports.RoadBookLockAreaData = RoadBookLockAreaData;
//# sourceMappingURL=ActivityRoadBookDefine.js.map
