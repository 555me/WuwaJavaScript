"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFunPlaySharpCommentById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    FunPlaySharpComment_1 = require("../Config/FunPlaySharpComment"),
    DB = "db_activityfunplay.db",
    FILE = "q.趣味玩法活动.xlsx",
    TABLE = "FunPlaySharpComment",
    COMMAND = "select BinData from `FunPlaySharpComment` where CommentId=?",
    KEY_PREFIX = "FunPlaySharpCommentById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFunPlaySharpCommentById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configFunPlaySharpCommentById.GetConfig"),
    CONFIG_STAT_PREFIX = "configFunPlaySharpCommentById.GetConfig(";
exports.configFunPlaySharpCommentById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            e = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (o) {
                var i = KEY_PREFIX + `#${n})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (m) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), m
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["CommentId", n])) {
                i = void 0;
                if ([e, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["CommentId", n]),
                    e) {
                    const m = FunPlaySharpComment_1.FunPlaySharpComment.getRootAsFunPlaySharpComment(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return o && (e = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, m)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FunPlaySharpCommentById.js.map
