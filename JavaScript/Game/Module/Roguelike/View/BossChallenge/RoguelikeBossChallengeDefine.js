"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeBossChallengeBuffData = exports.RoguelikeBossChallengeBossData = exports.sortBossDataListStable = exports.convertProtoToBossState = exports.ROGUELIKE_BOSS_CHALLENGE_INSTANCE_SUCCESS = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");

function convertProtoToBossState(t)
{

    switch (t)
    {

        case Protocol_1.Aki.Protocol.Hzp.Proto_Completed:
            return 0;
        case Protocol_1.Aki.Protocol.Hzp.Proto_Selectable:
            return 1;
        default:
            Protocol_1.Aki.Protocol.Hzp.Y5n;
            return 2
    }
}

function getBossStateSortPriority(t)
{

    switch (t)
    {

        case 0:
            return 0;
        case 1:
            return 1;
        case 2:
            return 2;
        default:
            return 3
    }
}

function sortBossDataListStable(t)
{

    t = t.map((t, o) => (
    {

        BossData: t,
        OriginalIndex: o
    }));
    return t.sort((t, o) =>
    {

        var s = getBossStateSortPriority(t.BossData.State) - getBossStateSortPriority(o.BossData.State);
        return 0 != s ? s : t.OriginalIndex - o.OriginalIndex
    }), t.map(t => t.BossData)
}
exports.ROGUELIKE_BOSS_CHALLENGE_INSTANCE_SUCCESS = 3032;
exports.convertProtoToBossState = convertProtoToBossState;
exports.sortBossDataListStable = sortBossDataListStable;
class RoguelikeBossChallengeBossData
{

    constructor()
    {

        this.Id = 0;
        this.State = 2;
        this.IsSpecial = !1
    }
}
exports.RoguelikeBossChallengeBossData = RoguelikeBossChallengeBossData;
class RoguelikeBossChallengeBuffData
{

    constructor()
    {

        this.BossId = 0;
        this.Id = 0;
        this.IsNew = !1;
        this.IsActive = !1;
        this.DescMode = 1
    }
}
exports.RoguelikeBossChallengeBuffData = RoguelikeBossChallengeBuffData;
//# sourceMappingURL=RoguelikeBossChallengeDefine.js.map
