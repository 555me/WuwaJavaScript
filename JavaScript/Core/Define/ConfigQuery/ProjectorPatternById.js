"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configProjectorPatternById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    ProjectorPattern_1 = require("../Config/ProjectorPattern"),
    DB = "db_projectorpattern.db",
    FILE = "k.可视化编辑/c.Csv/t.投影仪玩法配置/*.csv*",
    TABLE = "ProjectorPattern",
    COMMAND = "select BinData from `ProjectorPattern` where ProjectorPatternId=?",
    KEY_PREFIX = "ProjectorPatternById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configProjectorPatternById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configProjectorPatternById.GetConfig"),
    CONFIG_STAT_PREFIX = "configProjectorPatternById.GetConfig(";
exports.configProjectorPatternById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            e = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (t) {
                var r = KEY_PREFIX + `#${o})`;
                const i = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (i) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), i
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["ProjectorPatternId", o])) {
                r = void 0;
                if ([e, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                        "ProjectorPatternId", o
                    ]), e) {
                    const i = ProjectorPattern_1.ProjectorPattern.getRootAsProjectorPattern(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(r.buffer)));
                    return t && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, i)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ProjectorPatternById.js.map
