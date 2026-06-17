"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configExhibitPhantomById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    ExhibitPhantom_1 = require("../Config/ExhibitPhantom"),
    DB = "db_spring26.db",
    FILE = "z.展台.xlsx",
    TABLE = "ExhibitPhantom",
    COMMAND = "select BinData from `ExhibitPhantom` where Id=?",
    KEY_PREFIX = "ExhibitPhantomById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configExhibitPhantomById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configExhibitPhantomById.GetConfig"),
    CONFIG_STAT_PREFIX = "configExhibitPhantomById.GetConfig(";
exports.configExhibitPhantomById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            t = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (n) {
                var e = KEY_PREFIX + `#${o})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (C) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                e = void 0;
                if ([t, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), t) {
                    const C = ExhibitPhantom_1.ExhibitPhantom.getRootAsExhibitPhantom(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(e.buffer)));
                    return n && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ExhibitPhantomById.js.map
